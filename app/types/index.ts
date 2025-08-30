// app/types/index.ts
export interface GameState {
  playerCount: number;
  currentPlayer: number | null;
  selectedQuestion: string | null;
  gamePhase: 'playerInput' | 'spinning' | 'choice' | 'question';
  questionType: 'truth' | 'dare' | null;
}

export interface SpinnerProps {
  segments: number;
  onSpinComplete: (player: number) => void;
  language: 'en' | 'am';
}

export interface QuestionDisplayProps {
  player: number;
  question: string;
  questionType: 'truth' | 'dare';
  onNewGame: () => void;
  language: 'en' | 'am';
  onRegenerate: () => void;
  onAddPoint: () => void;
}

export type Language = 'en' | 'am';