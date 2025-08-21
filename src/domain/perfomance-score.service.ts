type HandlerResult = {
  action: string;
  points: number;
} | null;

export class PerfomanceScoreService {
  private readonly SCORING_RULES = {
    GOAL: 10,
    ASSIST: 5,
    KEY_PASS: 2,
    YELLOW_CARD: -1,
    RED_CARD: -3,
  };

  private readonly scoreRuleHandler = new Map<
    string,
    (event: EventData) => HandlerResult
  >([
    ['PASS', this._handlePass.bind(this)],
    ['SHOT', this._handleShot.bind(this)],
    ['CARD', this._handleCard.bind(this)],
  ]);

  private _handlePass(event: EventData): HandlerResult {
    if (event.isAssist) {
      return { action: 'ASSIST', points: this.SCORING_RULES.ASSIST };
    }
    if (event.isKeyPass) {
      return { action: 'KEY_PASS', points: this.SCORING_RULES.KEY_PASS };
    }

    return null;
  }

  private _handleShot(event: EventData): HandlerResult {
    if (event.isGoal) {
      return { action: 'GOAL', points: this.SCORING_RULES.GOAL };
    }
    if (event.xG !== undefined) {
      return { action: 'SHOT_ON_TARGET_XG', points: event.xG };
    }

    return null;
  }

  private _handleCard(event: EventData): HandlerResult {
    if (event.cardType === 'YELLOW') {
      return { action: 'YELLOW_CARD', points: this.SCORING_RULES.YELLOW_CARD };
    }
    if (event.cardType === 'RED') {
      return { action: 'RED_CARD', points: this.SCORING_RULES.RED_CARD };
    }

    return null;
  }

  calcualte(playerId: string, events: EventData[]): PerfomanceScore {
    const playerEvents = events.filter((event) => event.playerId === playerId);
    const scoreMap = new Map<
      string,
      { points: number; count: number; timestamps: string[] }
    >();

    for (const event of playerEvents) {
      const handler = this.scoreRuleHandler.get(event.type);
      if (handler) {
        const result = handler(event);
        if (result) {
          const existing = scoreMap.get(result.action);
          if (existing) {
            scoreMap.set(result.action, {
              points: existing.points + result.points,
              count: existing.count + 1,
              timestamps: existing.timestamps.concat(event.timestamp),
            });
          } else {
            scoreMap.set(result.action, {
              points: result.points,
              count: 1,
              timestamps: [event.timestamp],
            });
          }
        }
      }
    }

    const breakdown: PerfomanceScoreBreakdown[] = Array.from(
      scoreMap.entries(),
    ).map(([action, data]) => ({
      action,
      points: data.points,
      count: data.count,
      timestamps: data.timestamps,
    }));

    const totalScore = breakdown.reduce((sum, item) => sum + item.points, 0);

    return { totalScore, breakdown };
  }
}

export interface EventData {
  type: string;
  playerId: string;
  timestamp: string;
  isKeyPass?: boolean;
  isAssist?: boolean;
  isGoal?: boolean;
  xG?: number;
  cardType?: 'YELLOW' | 'RED';
}

export interface PerfomanceScoreBreakdown {
  action: string;
  points: number;
  count: number;
  timestamps: string[];
}

export type PerfomanceScore = {
  totalScore: number;
  breakdown: PerfomanceScoreBreakdown[];
};
