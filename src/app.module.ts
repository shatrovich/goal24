import { Module } from '@nestjs/common';

import { PlayerPerfomanceController } from './player-perfomance.controller';
import { PlayerPerfomanceService } from './application/player-perfomance.service';
import { PerfomanceScoreService } from './domain/perfomance-score.service';

@Module({
  imports: [],
  controllers: [PlayerPerfomanceController],
  providers: [
    PlayerPerfomanceService,
    {
      useClass: PerfomanceScoreService,
      provide: 'PERFOMANCE_SCORE_SERVICE',
    },
  ],
})
export class AppModule {}
