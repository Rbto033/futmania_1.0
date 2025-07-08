// Local storage service for daily attempts
export interface DailyAttempt {
  game: string;
  date: string;
  played: boolean;
  score?: number;
  completed?: boolean;
  won?: boolean; // New field to track if the game was won
}

export const localStorageService = {
  // Get today's date in YYYY-MM-DD format
  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  },

  // Check if user can play a game today
  canPlayToday(game: string): boolean {
    const today = this.getTodayDate();
    const key = `futbolmania_${game}_${today}`;
    const attempt = localStorage.getItem(key);
    return !attempt; // Can play if no record exists
  },

  // Record that a game was played today
  recordAttempt(game: string, score: number = 0, completed: boolean = false, won: boolean = false): void {
    const today = this.getTodayDate();
    const key = `futbolmania_${game}_${today}`;
    
    const attempt: DailyAttempt = {
      game,
      date: today,
      played: true,
      score,
      completed,
      won
    };
    
    localStorage.setItem(key, JSON.stringify(attempt));
  },

  // Get time until next day (00:00)
  getTimeUntilReset(): number {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    return tomorrow.getTime() - now.getTime();
  },

  // Get today's attempt for a game (if any)
  getTodayAttempt(game: string): DailyAttempt | null {
    const today = this.getTodayDate();
    const key = `futbolmania_${game}_${today}`;
    const attempt = localStorage.getItem(key);
    
    if (attempt) {
      try {
        return JSON.parse(attempt);
      } catch {
        return null;
      }
    }
    
    return null;
  },

  // Clean up old attempts (older than 7 days)
  cleanupOldAttempts(): void {
    const today = new Date();
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const cutoffDate = sevenDaysAgo.toISOString().split('T')[0];
    
    // Get all localStorage keys
    const keys = Object.keys(localStorage);
    
    // Remove old futbolmania attempts
    keys.forEach(key => {
      if (key.startsWith('futbolmania_')) {
        const parts = key.split('_');
        if (parts.length >= 3) {
          const date = parts[parts.length - 1];
          if (date < cutoffDate) {
            localStorage.removeItem(key);
          }
        }
      }
    });
  },

  // Get all games played today
  getTodayGames(): string[] {
    const today = this.getTodayDate();
    const keys = Object.keys(localStorage);
    const games: string[] = [];
    
    keys.forEach(key => {
      if (key.startsWith('futbolmania_') && key.endsWith(`_${today}`)) {
        const parts = key.split('_');
        if (parts.length >= 3) {
          const game = parts.slice(1, -1).join('_'); // Handle games with hyphens
          games.push(game);
        }
      }
    });
    
    return games;
  },

  // Get today's game results with win/lose status
  getTodayResults(): { game: string; won: boolean; score: number }[] {
    const today = this.getTodayDate();
    const keys = Object.keys(localStorage);
    const results: { game: string; won: boolean; score: number }[] = [];
    
    keys.forEach(key => {
      if (key.startsWith('futbolmania_') && key.endsWith(`_${today}`)) {
        const attempt = localStorage.getItem(key);
        if (attempt) {
          try {
            const parsed: DailyAttempt = JSON.parse(attempt);
            const parts = key.split('_');
            if (parts.length >= 3) {
              const game = parts.slice(1, -1).join('_');
              results.push({
                game,
                won: parsed.won || false,
                score: parsed.score || 0
              });
            }
          } catch {
            // Ignore invalid entries
          }
        }
      }
    });
    
    return results;
  },

  // Get today's win/lose counts
  getTodayStats(): { wins: number; losses: number; total: number } {
    const results = this.getTodayResults();
    const wins = results.filter(r => r.won).length;
    const losses = results.filter(r => !r.won).length;
    
    return {
      wins,
      losses,
      total: results.length
    };
  }
};

// Initialize cleanup on app start
localStorageService.cleanupOldAttempts();