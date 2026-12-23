export interface ChatbotMessageItem {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

export interface ChatbotRequest {
  message: string;
  dateRevealed: boolean;
}
