import { Inject, Injectable } from '@nestjs/common';
import { PerfomanceEventData } from 'src/domain/perfomance-event-data';
import {
  PerfomanceScoreBreakdown,
  PerfomanceScoreService,
} from 'src/domain/perfomance-score.service';

@Injectable()
export class PlayerPerfomanceService {
  constructor(
    @Inject('PERFOMANCE_SCORE_SERVICE')
    private readonly perfomanceScoreService: PerfomanceScoreService,
  ) {}

  async calculate(
    input: PlayerPerformanceCalculateInput,
  ): Promise<PlayerPerformanceCalculateOutput> {
    const { matchId, playerId, events } = input;

    const result = this.perfomanceScoreService.calcualte(playerId, events);

    return {
      playerId,
      matchId,
      totalScore: Math.round(result.totalScore * 100) / 100,
      breakdown: result.breakdown,
    };
  }
}

export interface PlayerPerformanceCalculateInput {
  matchId: string;
  playerId: string;
  events: PerfomanceEventData[];
}

export interface PlayerPerformanceCalculateOutput {
  playerId: string;
  matchId: string;
  totalScore: number;
  breakdown: PerfomanceScoreBreakdown[];
}
