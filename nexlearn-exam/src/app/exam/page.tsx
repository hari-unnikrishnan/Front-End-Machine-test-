"use client";

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useExamStore } from '@/store/useExamStore';
import { examAPI } from '@/lib/api';
import { QuestionsResponse } from '@/types';

export default function ExamPage() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const {
    questions,
    answers,
    timeLeft,
    isSubmitted,
    setQuestions,
    selectAnswer,
    startExam,
    tickTimer,
    submitExam,
  } = useExamStore();
const [loading, setLoading] = useState(false);
  const [instruction, setInstruction] = useState('');
  const timerRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    if (questions.length === 0) {
      loadExam();
    }
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      timerRef.current = setInterval(() => {
        tickTimer();
      }, 1000);
      return () => clearInterval(timerRef.current!);
    }
    if (timeLeft === 0) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  useEffect(() => {
    if (!useAuthStore.getState().isAuthenticated) {
      router.push('/send-otp');
    }
  }, []);

  const loadExam = async () => {
    setLoading(true);
    try {
      const res = await examAPI.listQuestions();
      if (res.data.success) {
        setQuestions(res.data.questions);
        setInstruction(res.data.instruction);
        startExam(res.data.total_time);
      }
    } catch (error) {
      console.error('Failed to load exam');
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId: number, optionId: number) => {
    selectAnswer(questionId, optionId);
  };

  const handleSubmit = async () => {
    submitExam();
    setLoading(true);
    const answersArray = Object.entries(answers).map(([qId, oId]) => ({
      question_id: parseInt(qId),
      selected_option_id: oId,
    }));
    try {
      const res = await examAPI.submitAnswers({ answers: JSON.stringify(answersArray) });
      if (res.data.success) {
        useExamStore.getState().setScore(res.data.score);
        router.push('/results');
      }
    } catch (error) {
      console.error('Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  if (loading && questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading exam...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Nexlearn Exam</h1>
          <div className="flex items-center gap-4">
            <div className="text-lg font-mono bg-red-100 text-red-800 px-3 py-1 rounded-full">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </div>
            <Button variant="outline" onClick={logout}>Logout</Button>
          </div>
        </div>
        {instruction && (
          <div className="max-w-4xl mx-auto px-4 pb-4 bg-blue-50 border-b">
            <p className="text-sm text-blue-800">{instruction}</p>
          </div>
        )}
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 border">
              <h2 className="text-xl font-semibold mb-4">Progress</h2>
              <div className="space-y-2">
                <p>Answered: {Object.values(answers).filter(Boolean).length} / {questions.length}</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <Button onClick={handleSubmit} className="w-full" disabled={loading || isSubmitted}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isSubmitted ? 'Submitted' : 'Submit Exam'}
            </Button>
          </div>
        </div>
        <div className="mt-8 space-y-4">
          {questions.map((question) => (
            <div key={question.id} className="bg-white rounded-xl shadow-sm p-6 border">
              <h3 className="font-semibold mb-4">Q{question.id}: {question.question_text}</h3>
              <div className="space-y-2">
                {question.options.map((option) => (
                  <label key={option.id} className="flex items-center p-3 hover:bg-gray-50 rounded cursor-pointer">
                    <input
                      type="radio"
                      name={`q${question.id}`}
                      value={option.id}
                      checked={answers[question.id] === option.id}
                      onChange={() => handleSelect(question.id, option.id)}
                      className="mr-3 h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span>{option.text}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

