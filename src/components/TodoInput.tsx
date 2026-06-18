import { useState } from 'react';
import { Plus, CheckSquare } from 'lucide-react';
import clsx from 'clsx';

type TodoInputProps = {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasTodos: boolean;
};

export default function TodoInput({ onAdd, onToggleAll, hasTodos }: TodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleAll}
        disabled={!hasTodos}
        title="Toggle all"
        className={clsx(
          'p-2 rounded-lg transition-colors',
          hasTodos
            ? 'text-slate-500 hover:text-brand hover:bg-brand/10'
            : 'text-slate-300 cursor-not-allowed'
        )}
      >
        <CheckSquare className="w-5 h-5" />
      </button>
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-slate-800 placeholder-slate-400"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className={clsx(
          'px-4 py-3 rounded-lg font-medium flex items-center gap-1 transition-colors',
          text.trim()
            ? 'bg-brand text-white hover:bg-brand-dark'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        )}
      >
        <Plus className="w-5 h-5" />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  );
}
