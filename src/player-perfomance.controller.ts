import { Body, Controller, Post } from '@nestjs/common';
import {
  EventData,
  PerfomanceScoreBreakdown,
} from './domain/perfomance-score.service';
import { PlayerPerfomanceService } from './application/player-perfomance.service';

@Controller({ version: '1', path: '/player_perfomance' })
export class PlayerPerfomanceController {
  constructor(
    private readonly playerPerfomanceService: PlayerPerfomanceService,
  ) {}

  @Post('/calculate')
  async calculate(
    @Body() body: PlayerPerformanceCalculateRequest,
  ): Promise<PlayerPerformanceCalculateResponse> {
    return await this.playerPerfomanceService.calculate({
      matchId: body.matchId,
      playerId: body.playerId,
      events: body.events,
    });
  }
}

export interface PlayerPerformanceCalculateRequest {
  matchId: string;
  playerId: string;
  events: EventData[];
}

export interface PlayerPerformanceCalculateResponse {
  playerId: string;
  matchId: string;
  totalScore: number;
  breakdown: PerfomanceScoreBreakdown[];
}
