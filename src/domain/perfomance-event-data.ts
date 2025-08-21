export interface PerfomanceEventData {
  type: string;
  playerId: string;
  timestamp: string;
  isKeyPass?: boolean;
  isAssist?: boolean;
  isGoal?: boolean;
  xG?: number;
  cardType?: 'YELLOW' | 'RED';
}
