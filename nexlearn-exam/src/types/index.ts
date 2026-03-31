export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface SendOtpPayload {
  mobile: string;
}

export interface SendOtpResponse extends ApiResponse {}

export interface VerifyOtpPayload {
  mobile: string;
  otp: string;
}

export interface VerifyOtpResponse extends ApiResponse {
  login: boolean;
  access_token?: string;
  refresh_token?: string;
  token_type?: string;
}

export interface CreateProfilePayload {
  mobile: string;
  name: string;
  email: string;
  qualification: string;
  profile_image: File;
}

export interface CreateProfileResponse extends ApiResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id?: string;
    mobile: string;
    name?: string;
    email?: string;
    qualification?: string;
  };
}

export interface Question {
  id: number;
  question_text: string;
  options: Array<{
    id: number;
    text: string;
  }>;
}

export interface QuestionsResponse extends ApiResponse {
  questions_count: number;
  total_marks: number;
  total_time: number;
  time_for_each_question: number;
  mark_per_each_answer: number;
  instruction: string;
  questions: Question[];
}

export interface Answer {
  question_id: number;
  selected_option_id: number | null;
}

export interface SubmitAnswersPayload {
  answers: string; // JSON string
}

export interface SubmitResponse extends ApiResponse {
  exam_history_id: string;
  score: number;
  correct: number;
  wrong: number;
  not_attempted: number;
  submitted_at: string;
  details: Array<{
    question_id: number;
    is_correct: boolean;
  }>;
}

export interface User {
  mobile: string;
  name?: string;
  email?: string;
  qualification?: string;
}

