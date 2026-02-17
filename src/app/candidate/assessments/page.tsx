"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Award, CheckCircle, Clock, Play, ShieldCheck, Star, X, AlertCircle } from "lucide-react";

// Mock Questions Database
const QUIZ_DATA: Record<string, { question: string; options: string[]; correct: number }[]> = {
    "React": [
        {
            question: "What is the primary purpose of useEffect?",
            options: ["To handle side effects", "To create components", "To style elements", "To manage global state"],
            correct: 0
        },
        {
            question: "Which hook is used for state management?",
            options: ["useEffect", "useState", "useContext", "useReducer"],
            correct: 1
        },
        {
            question: "What prevents a React component from re-rendering unnecessarily?",
            options: ["React.memo", "useMemo", "useCallback", "All of the above"],
            correct: 3
        },
        {
            question: "How do you pass data to a child component?",
            options: ["State", "Props", "Context", "Redux"],
            correct: 1
        },
        {
            question: "What is the virtual DOM?",
            options: ["A direct copy of the browser DOM", "A lightweight copy of the DOM in memory", "A database for React", "A browser extension"],
            correct: 1
        }
    ]
};

export default function SkillAssessments() {
    const [assessments, setAssessments] = useState([
        { id: 1, skill: "React", level: "Advanced", status: "Pending", score: null, date: null, icon: "⚛️" },
        { id: 2, skill: "TypeScript", level: "Intermediate", status: "Pending", score: null, date: null, icon: "TS" },
        { id: 3, skill: "Tailwind CSS", level: "Advanced", status: "Verified", score: "88%", date: "Nov 02, 2025", icon: "🎨" },
        { id: 4, skill: "Next.js", level: "Intermediate", status: "Not Started", score: null, date: null, icon: "N" },
        { id: 5, skill: "Node.js", level: "Intermediate", status: "Not Started", score: null, date: null, icon: "🟢" }
    ]);

    const [isQuizOpen, setIsQuizOpen] = useState(false);
    const [currentQuiz, setCurrentQuiz] = useState<string | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [quizCompleted, setQuizCompleted] = useState(false);

    const startQuiz = (skillName: string) => {
        if (!QUIZ_DATA[skillName]) {
            alert("Quiz not available for this skill yet.");
            return;
        }
        setCurrentQuiz(skillName);
        setCurrentQuestionIndex(0);
        setSelectedOption(null);
        setScore(0);
        setQuizCompleted(false);
        setIsQuizOpen(true);
    };

    const handleAnswer = () => {
        if (selectedOption === null || !currentQuiz) return;

        const isCorrect = selectedOption === QUIZ_DATA[currentQuiz][currentQuestionIndex].correct;
        if (isCorrect) setScore(prev => prev + 1);

        if (currentQuestionIndex < QUIZ_DATA[currentQuiz].length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            finishQuiz(isCorrect ? score + 1 : score);
        }
    };

    const finishQuiz = (finalScore: number) => {
        setQuizCompleted(true);
        const totalQuestions = QUIZ_DATA[currentQuiz!].length;
        const percentage = Math.round((finalScore / totalQuestions) * 100);

        // Update assessment status if passed (>= 60%)
        if (percentage >= 60) {
            setAssessments(prev => prev.map(a => {
                if (a.skill === currentQuiz) {
                    return {
                        ...a,
                        status: "Verified",
                        score: `${percentage}%`,
                        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    };
                }
                return a;
            }));
        }
    };

    const closeQuiz = () => {
        setIsQuizOpen(false);
        setCurrentQuiz(null);
    };

    const verifiedCount = assessments.filter(a => a.status === "Verified").length;

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Award className="h-6 w-6 text-indigo-600" />
                        Skill Verification
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Earn badges to prove your expertise to recruiters.
                    </p>
                </div>
                <Card padding="sm" className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-900/50 flex items-center gap-4">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                        <ShieldCheck className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Verified Skills</p>
                        <p className="text-lg font-bold text-indigo-700 dark:text-indigo-400">{verifiedCount} / {assessments.length}</p>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {assessments.map((item) => (
                    <Card key={item.id} padding="none" className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                        {item.status === "Verified" && (
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-sm z-10">
                                VERIFIED
                            </div>
                        )}

                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="h-12 w-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-2xl shadow-sm">
                                    {item.icon}
                                </div>
                                {item.status === "Verified" && (
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{item.score}</p>
                                        <p className="text-xs text-slate-500">Score</p>
                                    </div>
                                )}
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{item.skill}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{item.level} Assessment</p>

                            {item.status === "Verified" ? (
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg">
                                        <CheckCircle className="h-4 w-4" />
                                        Badge Earned
                                    </div>
                                    <p className="text-xs text-slate-400 flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        Verified on {item.date}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 p-2 rounded-lg">
                                        <Clock className="h-4 w-4" />
                                        ~5 mins • 5 Questions
                                    </div>
                                    <Button
                                        onClick={() => startQuiz(item.skill)}
                                        className="w-full group-hover:bg-indigo-600 group-hover:text-white transition-colors"
                                    >
                                        <Play className="h-4 w-4 mr-2" />
                                        Start Quiz
                                    </Button>
                                </div>
                            )}
                        </div>
                    </Card>
                ))}

                {/* Coming Soon Card */}
                <Card padding="none" className="border-dashed border-2 border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 flex flex-col items-center justify-center p-8 text-center opacity-75 hover:opacity-100 transition-opacity">
                    <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                        <Star className="h-6 w-6 text-slate-400" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">More Coming Soon</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        We are adding new skill assessments weekly.
                    </p>
                </Card>
            </div>

            {/* Quiz Modal */}
            <Modal isOpen={isQuizOpen} onClose={closeQuiz} title={`${currentQuiz} Assessment`}>
                {!quizCompleted && currentQuiz && QUIZ_DATA[currentQuiz] ? (
                    <div className="space-y-6 mt-4">
                        <div className="flex justify-between text-sm text-slate-500">
                            <span>Question {currentQuestionIndex + 1} of {QUIZ_DATA[currentQuiz].length}</span>
                            <span>Time Remaining: 14:20</span>
                        </div>

                        <div className="w-full bg-slate-200 rounded-full h-2 dark:bg-slate-700">
                            <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${((currentQuestionIndex + 1) / QUIZ_DATA[currentQuiz].length) * 100}%` }}></div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {QUIZ_DATA[currentQuiz][currentQuestionIndex].question}
                        </h3>

                        <div className="space-y-3">
                            {QUIZ_DATA[currentQuiz][currentQuestionIndex].options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedOption(idx)}
                                    className={`w-full text-left p-4 rounded-lg border transition-all ${selectedOption === idx
                                            ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
                                            : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button onClick={handleAnswer} disabled={selectedOption === null}>
                                {currentQuestionIndex === QUIZ_DATA[currentQuiz].length - 1 ? "Finish Quiz" : "Next Question"}
                            </Button>
                        </div>
                    </div>
                ) : quizCompleted ? (
                    <div className="text-center py-8 space-y-6">
                        {(() => {
                            const total = currentQuiz ? QUIZ_DATA[currentQuiz].length : 0;
                            const percentage = Math.round((score / total) * 100);
                            const passed = percentage >= 60;

                            return (
                                <>
                                    <div className={`h-24 w-24 rounded-full flex items-center justify-center mx-auto ${passed ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"}`}>
                                        {passed ? <Award className="h-12 w-12" /> : <AlertCircle className="h-12 w-12" />}
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                            {passed ? "Assessment Passed!" : "Assessment Failed"}
                                        </h3>
                                        <p className="text-slate-500">
                                            You scored <span className="font-bold text-slate-900 dark:text-white">{percentage}%</span> ({score}/{total})
                                        </p>
                                    </div>

                                    {passed ? (
                                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg text-emerald-700 dark:text-emerald-300 text-sm">
                                            Congratulations! A verified badge has been added to your profile.
                                        </div>
                                    ) : (
                                        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg text-red-700 dark:text-red-300 text-sm">
                                            Don't worry! You can retake this assessment in 24 hours.
                                        </div>
                                    )}

                                    <Button onClick={closeQuiz} className="w-full">
                                        Back to Assessments
                                    </Button>
                                </>
                            );
                        })()}
                    </div>
                ) : (
                    <div className="py-8 text-center text-slate-500">
                        Loading quiz data...
                    </div>
                )}
            </Modal>
        </div>
    );
}
