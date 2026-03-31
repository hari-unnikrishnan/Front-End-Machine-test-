import { create } from 'zustand';

interface ExamState {
  questions: Question[];
  answers: Record<number, number | null>;
  timeLeft: number;
  score: number;
  isSubmitted: boolean;
}

interface ExamActions {
  setQuestions: (questions: Question[]) => void;
  selectAnswer: (questionId: number, optionId: number | null) => void;
  startExam: (totalTime: number) => void;
  tickTimer: () => void;
  submitExam: () => void;
  setScore: (score: number) => void;
}

type Question = import('@/types').Question;

type ExamStore = ExamState & ExamActions;

export const useExamStore = create<ExamStore>((set, get) => ({
  questions: [],
  answers: {},
  timeLeft: 0,
  score: 0,
  isSubmitted: false,
  setQuestions: (questions) => set({ questions, answers: {}, timeLeft: 0, score: 0, isSubmitted: false }),
  selectAnswer: (questionId, optionId) => {
    set((state) => ({
      answers: { ...state.answers, [questionId]: optionId },
    }));
  },
  startExam: (totalTime) => set({ timeLeft: totalTime }),
  tickTimer: () => {
    set((state) => ({
      timeLeft: state.timeLeft > 0 ? state.timeLeft - 1 : 0,
    }));
  },
  submitExam: () => set({ isSubmitted: true }),
  setScore: (score) => set({ score }),
}));

// Use interval in component for timer

