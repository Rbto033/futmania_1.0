import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface StorageEvent {
  type: string
  table: string
  record: {
    id: string
    bucket_id: string
    name: string
    owner: string
    created_at: string
    updated_at: string
    last_accessed_at: string
    metadata: any
  }
  schema: string
  old_record: any
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          persistSession: false,
        },
      }
    )

    // Check if this is a manual processing request
    const url = new URL(req.url)
    if (url.pathname.includes('/process-existing')) {
      return await processExistingImages(supabaseClient)
    }

    // Handle storage webhook event
    const event: StorageEvent = await req.json()
    
    if (event.type !== 'INSERT') {
      return new Response(JSON.stringify({ message: 'Event type not handled' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    const bucketName = event.record.bucket_id
    const filePath = event.record.name

    // Skip if not our game assets bucket
    if (bucketName !== 'game-assets') {
      return new Response(JSON.stringify({ message: 'Not a game assets bucket' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    const result = await updateImageUrl(supabaseClient, bucketName, filePath)
    
    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: result.success ? 200 : 400,
    })

  } catch (error) {
    console.error('Function error:', error)
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})

async function updateImageUrl(supabaseClient: any, bucketName: string, filePath: string) {
  try {
    // Construct the public URL
    const publicUrl = `${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/${bucketName}/${filePath}`

    // Extract the entity name from the file path
    const fileName = filePath.split('/').pop()?.split('.')[0]
    if (!fileName) {
      throw new Error('Could not extract file name from path.')
    }

    // Convert filename to proper name format
    const entityName = fileName
      .replace(/_/g, ' ')
      .replace(/-/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')

    let tableName: string | null = null
    let urlColumn: string | null = null
    let nameColumn: string = 'nombre'

    // Determine which table and column to update based on the file path
    if (filePath.startsWith('logos-equipos/') || filePath.startsWith('equipos/')) {
      tableName = 'equipos'
      urlColumn = 'logo_url'
    } else if (filePath.startsWith('logos-selecciones/') || filePath.startsWith('selecciones/')) {
      tableName = 'selecciones'
      urlColumn = 'logo_url'
    } else if (filePath.startsWith('avatares-jugadores/') || filePath.startsWith('jugadores/')) {
      tableName = 'jugadores'
      urlColumn = 'avatar_url'
    } else if (filePath.startsWith('avatares-jugadores-retro/') || filePath.startsWith('jugadores-retro/')) {
      tableName = 'jugadores_retro'
      urlColumn = 'avatar_url'
    } else if (filePath.startsWith('imagenes-estadios/') || filePath.startsWith('estadios/')) {
      tableName = 'estadios'
      urlColumn = 'imagen_url'
    }

    if (!tableName || !urlColumn) {
      return {
        success: false,
        message: `No matching table found for path: ${filePath}`,
        entityName,
        filePath
      }
    }

    // Try to find the record by name (case insensitive)
    const { data: records, error: selectError } = await supabaseClient
      .from(tableName)
      .select('id, nombre')
      .ilike(nameColumn, `%${entityName}%`)

    if (selectError) {
      throw selectError
    }

    if (!records || records.length === 0) {
      // Try alternative matching strategies
      const alternativeNames = [
        entityName,
        entityName.replace(/\s+/g, ''),
        fileName.replace(/_/g, '').replace(/-/g, ''),
        fileName
      ]

      let foundRecord = null
      for (const altName of alternativeNames) {
        const { data: altRecords } = await supabaseClient
          .from(tableName)
          .select('id, nombre')
          .ilike(nameColumn, `%${altName}%`)

        if (altRecords && altRecords.length > 0) {
          foundRecord = altRecords[0]
          break
        }
      }

      if (!foundRecord) {
        return {
          success: false,
          message: `No record found for entity: ${entityName} in table: ${tableName}`,
          entityName,
          filePath,
          tableName
        }
      }

      records[0] = foundRecord
    }

    // Update the record with the image URL
    const { data, error: updateError } = await supabaseClient
      .from(tableName)
      .update({ [urlColumn]: publicUrl })
      .eq('id', records[0].id)
      .select()

    if (updateError) {
      throw updateError
    }

    return {
      success: true,
      message: `Successfully updated ${tableName} for ${records[0].nombre}`,
      data: {
        table: tableName,
        record: records[0].nombre,
        url: publicUrl,
        column: urlColumn
      }
    }

  } catch (error) {
    return {
      success: false,
      error: error.message,
      filePath,
      entityName: fileName
    }
  }
}

async function processExistingImages(supabaseClient: any) {
  try {
    console.log('Processing existing images...')
    
    // Get all files from the game-assets bucket
    const { data: files, error: listError } = await supabaseClient.storage
      .from('game-assets')
      .list('', {
        limit: 1000,
        sortBy: { column: 'name', order: 'asc' }
      })

    if (listError) {
      throw listError
    }

    if (!files || files.length === 0) {
      return new Response(JSON.stringify({
        success: true,
        message: 'No files found in game-assets bucket',
        processed: 0
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    const results = []
    let processed = 0
    let successful = 0

    // Process each file
    for (const file of files) {
      if (file.name && !file.name.endsWith('/')) { // Skip folders
        const result = await updateImageUrl(supabaseClient, 'game-assets', file.name)
        results.push({
          file: file.name,
          ...result
        })
        processed++
        if (result.success) successful++
      }
    }

    // Also check subfolders
    const folders = ['logos-equipos', 'logos-selecciones', 'avatares-jugadores', 'avatares-jugadores-retro', 'imagenes-estadios', 'equipos', 'selecciones', 'jugadores', 'jugadores-retro', 'estadios']
    
    for (const folder of folders) {
      const { data: folderFiles } = await supabaseClient.storage
        .from('game-assets')
        .list(folder, {
          limit: 1000,
          sortBy: { column: 'name', order: 'asc' }
        })

      if (folderFiles && folderFiles.length > 0) {
        for (const file of folderFiles) {
          if (file.name && !file.name.endsWith('/')) {
            const filePath = `${folder}/${file.name}`
            const result = await updateImageUrl(supabaseClient, 'game-assets', filePath)
            results.push({
              file: filePath,
              ...result
            })
            processed++
            if (result.success) successful++
          }
        }
      }
    }

    return new Response(JSON.stringify({
      success: true,
      message: `Processed ${processed} files, ${successful} successful updates`,
      processed,
      successful,
      failed: processed - successful,
      results: results.filter(r => !r.success) // Only show failed ones to reduce response size
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (error) {
    console.error('Error processing existing images:', error)
    return new Response(JSON.stringify({
      success: false,
      error: error.message
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
}