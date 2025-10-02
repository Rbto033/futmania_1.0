/*
  # Setup Storage and Hooks for Automatic Image URL Updates

  1. Storage Setup
    - Create game-assets bucket if not exists
    - Set up proper policies for public access
    
  2. Database Functions
    - Create function to handle storage events
    - Set up triggers for automatic URL updates
*/

-- Create storage bucket for game assets (if not exists)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'game-assets',
  'game-assets',
  true,
  52428800, -- 50MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Set up storage policies for public access
CREATE POLICY IF NOT EXISTS "Public Access for Game Assets" ON storage.objects
FOR SELECT USING (bucket_id = 'game-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can upload game assets" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'game-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can update game assets" ON storage.objects
FOR UPDATE USING (bucket_id = 'game-assets');

CREATE POLICY IF NOT EXISTS "Authenticated users can delete game assets" ON storage.objects
FOR DELETE USING (bucket_id = 'game-assets');

-- Create a function to process image URL updates
CREATE OR REPLACE FUNCTION process_image_upload()
RETURNS TRIGGER AS $$
DECLARE
  file_path TEXT;
  entity_name TEXT;
  table_name TEXT;
  url_column TEXT;
  public_url TEXT;
  record_id UUID;
BEGIN
  -- Only process inserts in the game-assets bucket
  IF NEW.bucket_id != 'game-assets' THEN
    RETURN NEW;
  END IF;

  file_path := NEW.name;
  
  -- Extract entity name from file path
  entity_name := regexp_replace(
    split_part(split_part(file_path, '/', -1), '.', 1),
    '[_-]', ' ', 'g'
  );
  
  -- Convert to proper case
  entity_name := initcap(entity_name);
  
  -- Determine target table and column based on file path
  IF file_path LIKE 'logos-equipos/%' OR file_path LIKE 'equipos/%' THEN
    table_name := 'equipos';
    url_column := 'logo_url';
  ELSIF file_path LIKE 'logos-selecciones/%' OR file_path LIKE 'selecciones/%' THEN
    table_name := 'selecciones';
    url_column := 'logo_url';
  ELSIF file_path LIKE 'avatares-jugadores/%' OR file_path LIKE 'jugadores/%' THEN
    table_name := 'jugadores';
    url_column := 'avatar_url';
  ELSIF file_path LIKE 'avatares-jugadores-retro/%' OR file_path LIKE 'jugadores-retro/%' THEN
    table_name := 'jugadores_retro';
    url_column := 'avatar_url';
  ELSIF file_path LIKE 'imagenes-estadios/%' OR file_path LIKE 'estadios/%' THEN
    table_name := 'estadios';
    url_column := 'imagen_url';
  ELSE
    -- Unknown file type, skip processing
    RETURN NEW;
  END IF;

  -- Construct public URL
  public_url := format('%s/storage/v1/object/public/%s/%s', 
    current_setting('app.supabase_url', true), 
    NEW.bucket_id, 
    NEW.name
  );

  -- Update the corresponding record
  EXECUTE format('
    UPDATE %I 
    SET %I = $1 
    WHERE nombre ILIKE $2
  ', table_name, url_column)
  USING public_url, '%' || entity_name || '%';

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for automatic URL updates
DROP TRIGGER IF EXISTS on_storage_object_created ON storage.objects;
CREATE TRIGGER on_storage_object_created
  AFTER INSERT ON storage.objects
  FOR EACH ROW
  EXECUTE FUNCTION process_image_upload();

-- Create a function to manually process existing images
CREATE OR REPLACE FUNCTION process_existing_images()
RETURNS TABLE(
  file_name TEXT,
  table_name TEXT,
  entity_name TEXT,
  success BOOLEAN,
  message TEXT
) AS $$
DECLARE
  file_record RECORD;
  entity_name_var TEXT;
  table_name_var TEXT;
  url_column_var TEXT;
  public_url_var TEXT;
  update_count INTEGER;
BEGIN
  -- Process all existing files in game-assets bucket
  FOR file_record IN 
    SELECT name, bucket_id 
    FROM storage.objects 
    WHERE bucket_id = 'game-assets' 
    AND name NOT LIKE '%/'  -- Skip folders
  LOOP
    -- Extract entity name from file path
    entity_name_var := regexp_replace(
      split_part(split_part(file_record.name, '/', -1), '.', 1),
      '[_-]', ' ', 'g'
    );
    entity_name_var := initcap(entity_name_var);
    
    -- Determine target table and column
    IF file_record.name LIKE 'logos-equipos/%' OR file_record.name LIKE 'equipos/%' THEN
      table_name_var := 'equipos';
      url_column_var := 'logo_url';
    ELSIF file_record.name LIKE 'logos-selecciones/%' OR file_record.name LIKE 'selecciones/%' THEN
      table_name_var := 'selecciones';
      url_column_var := 'logo_url';
    ELSIF file_record.name LIKE 'avatares-jugadores/%' OR file_record.name LIKE 'jugadores/%' THEN
      table_name_var := 'jugadores';
      url_column_var := 'avatar_url';
    ELSIF file_record.name LIKE 'avatares-jugadores-retro/%' OR file_record.name LIKE 'jugadores-retro/%' THEN
      table_name_var := 'jugadores_retro';
      url_column_var := 'avatar_url';
    ELSIF file_record.name LIKE 'imagenes-estadios/%' OR file_record.name LIKE 'estadios/%' THEN
      table_name_var := 'estadios';
      url_column_var := 'imagen_url';
    ELSE
      -- Return info about skipped file
      file_name := file_record.name;
      table_name := 'unknown';
      entity_name := entity_name_var;
      success := FALSE;
      message := 'Unknown file type, skipped';
      RETURN NEXT;
      CONTINUE;
    END IF;

    -- Construct public URL
    public_url_var := format('%s/storage/v1/object/public/%s/%s', 
      current_setting('app.supabase_url', true), 
      file_record.bucket_id, 
      file_record.name
    );

    -- Update the corresponding record
    EXECUTE format('
      UPDATE %I 
      SET %I = $1 
      WHERE nombre ILIKE $2
    ', table_name_var, url_column_var)
    USING public_url_var, '%' || entity_name_var || '%';
    
    GET DIAGNOSTICS update_count = ROW_COUNT;

    -- Return result
    file_name := file_record.name;
    table_name := table_name_var;
    entity_name := entity_name_var;
    success := update_count > 0;
    message := CASE 
      WHEN update_count > 0 THEN format('Updated %s records', update_count)
      ELSE 'No matching records found'
    END;
    
    RETURN NEXT;
  END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Set the Supabase URL setting (you'll need to replace this with your actual URL)
-- This should be set in your Supabase project settings, but we'll provide a default
DO $$
BEGIN
  -- Try to set a default URL pattern, but this should be configured properly in production
  PERFORM set_config('app.supabase_url', 'https://your-project-ref.supabase.co', false);
EXCEPTION WHEN OTHERS THEN
  -- Ignore errors if setting already exists or can't be set
  NULL;
END $$;