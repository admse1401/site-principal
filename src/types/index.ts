/* TypeScript Types for Aliança Tur Platform */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'employee' | 'manager';
  department?: string;
  created_at: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  video_url: string;
  duration: number; // em minutos
  order: number;
  created_at: string;
}

export interface TrainingProgress {
  id: string;
  user_id: string;
  module_id: string;
  completed: boolean;
  progress: number; // 0-100
  started_at: string;
  completed_at?: string;
}

export interface Certificate {
  id: string;
  user_id: string;
  training_id: string;
  issued_at: string;
  valid_until: string;
  pdf_url?: string;
}

export interface CorporateEvent {
  id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  location?: string;
  created_at: string;
}

export interface Document {
  id: string;
  title: string;
  description: string;
  file_url: string;
  category: 'hr' | 'policy' | 'procedure' | 'other';
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
