import { supabase } from '../lib/supabase';

export interface DailyGame {
  id: string;
  game_type: string;
  game_date: string;
  entity_id: string;
  entity_type: string;
  difficulty: string;
  created_at: string;
  updated_at: string;
}

export type GameType =
  | 'guess-player'
  | 'guess-player-retro'
  | 'guess-team'
  | 'guess-national'
  | 'guess-stadium'
  | 'wordle-player'
  | 'wordle-team';

export const dailyGameService = {
  async getDailyGame(gameType: GameType): Promise<DailyGame | null> {
    try {
      const userDate = this.getUserLocalDate();

      const { data, error } = await supabase
        .from('global_daily_games')
        .select('*')
        .eq('game_type', gameType)
        .eq('game_date', userDate)
        .maybeSingle();

      if (error) {
        console.warn('Error fetching daily game:', error);
        return null;
      }

      return data;
    } catch (err) {
      console.warn('Failed to fetch daily game:', err);
      return null;
    }
  },

  async ensureDailyGame(
    gameType: GameType,
    tableName: string,
    entityType: string
  ): Promise<DailyGame | null> {
    try {
      const existingGame = await this.getDailyGame(gameType);
      if (existingGame) {
        return existingGame;
      }

      const { data: entities } = await supabase
        .from(tableName)
        .select('id, dificultad');

      if (!entities || entities.length === 0) {
        console.warn(`No entities found in ${tableName}`);
        return null;
      }

      const randomEntity = entities[Math.floor(Math.random() * entities.length)];
      const userDate = this.getUserLocalDate();

      const { data: newGame, error } = await supabase
        .from('global_daily_games')
        .insert({
          game_type: gameType,
          game_date: userDate,
          entity_id: randomEntity.id,
          entity_type: entityType,
          difficulty: randomEntity.dificultad || 'medio',
        })
        .select()
        .maybeSingle();

      if (error) {
        console.warn('Error creating daily game:', error);
        return null;
      }

      return newGame;
    } catch (err) {
      console.warn('Failed to ensure daily game:', err);
      return null;
    }
  },

  getUserLocalDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  getNextMidnight(): Date {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setHours(24, 0, 0, 0);
    return tomorrow;
  },

  getTimeUntilMidnight(): number {
    const now = new Date();
    const midnight = this.getNextMidnight();
    return midnight.getTime() - now.getTime();
  },

  formatTimeUntilMidnight(): string {
    const ms = this.getTimeUntilMidnight();
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  }
};
