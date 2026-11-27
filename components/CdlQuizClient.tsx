"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { CDL_QUESTIONS } from "@/lib/reference-data";

export function CdlQuizClient() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const score = CDL_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="space-y-6">
      {CDL_QUESTIONS.map((q, qIdx) => {
        const selected = answers[qIdx];
        return (
          <div
            key={q.question}
            className="rounded-2xl border border-secondary-200 bg-white p-6 space-y-3"
          >
            <div className="text-xs font-bold uppercase text-primary-600">
              Question {qIdx + 1} of {CDL_QUESTIONS.length}
            </div>
            <h2 className="text-lg font-bold text-secondary-900">
              {q.question}
            </h2>
            <div className="space-y-2 pt-1">
              {q.options.map((opt, optIdx) => {
                const isSelected = selected === optIdx;
                const isCorrect = optIdx === q.correctIndex;
                let style =
                  "border-secondary-200 bg-white hover:border-primary-400";
                if (showResults) {
                  if (isCorrect)
                    style = "border-[#059669] bg-emerald-50 text-emerald-900";
                  else if (isSelected)
                    style = "border-red-500 bg-red-50 text-red-900";
                } else if (isSelected) {
                  style = "border-primary-600 bg-primary-50/70";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      !showResults &&
                      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                    }
                    className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-medium flex items-center justify-between gap-2 transition-colors ${style}`}
                  >
                    <span>{opt}</span>
                    {showResults && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    )}
                    {showResults && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
            {showResults && (
              <div className="rounded-xl bg-secondary-50 p-3.5 text-xs text-secondary-700">
                <strong>Explanation:</strong> {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      <div className="rounded-2xl gradient-dark text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {showResults ? (
            <>
              <div className="text-xs font-bold uppercase text-accent-400">
                Quiz Score
              </div>
              <div className="text-2xl font-extrabold">
                {score} / {CDL_QUESTIONS.length} Correct (
                {Math.round((score / CDL_QUESTIONS.length) * 100)}%)
              </div>
            </>
          ) : (
            <div className="text-sm text-secondary-200">
              Answered {Object.keys(answers).length} of {CDL_QUESTIONS.length}{" "}
              questions
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {!showResults ? (
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="btn-accent px-6 py-3 text-sm"
            >
              Grade Practice Test
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setShowResults(false);
              }}
              className="btn bg-white text-secondary-900 px-5 py-2.5 text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
