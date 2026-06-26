'use client';

export type MCQ = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

interface Props {
  question: MCQ;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export function MCQQuestion({ question, selectedIndex, onSelect }: Props) {
  return (
    <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">{question.question}</h2>
      <div className="grid gap-3">
        {question.options.map((option, index) => {
          const selected = selectedIndex === index;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(index)}
              className={`w-full rounded-3xl border px-4 py-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                selected
                  ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${
                    selected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm text-slate-800">{option}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default MCQQuestion;
