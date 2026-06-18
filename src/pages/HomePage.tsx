import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilters from '@/components/TodoFilters';
import { CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const {
    filtered,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    removeTodo,
    updateTodo,
    clearCompleted,
    toggleAll,
    remaining,
    completedCount,
    total,
  } = useTodos();

  return (
    <div className="min-h-screen w-full flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 mb-3">
            <CheckCircle2 className="w-10 h-10 text-brand" />
            <h1 className="text-4xl font-bold text-slate-800">My Todos</h1>
          </div>
          <p className="text-slate-600">Stay organized, get things done.</p>
        </header>

        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl border border-white/60 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <TodoInput onAdd={addTodo} onToggleAll={toggleAll} hasTodos={total > 0} />
          </div>

          <TodoList
            todos={filtered}
            onToggle={toggleTodo}
            onRemove={removeTodo}
            onUpdate={updateTodo}
            emptyMessage={
              total === 0
                ? 'No todos yet. Add one above to get started!'
                : filter === 'active'
                ? 'No active todos. Nice work!'
                : filter === 'completed'
                ? 'No completed todos yet.'
                : 'No todos to show.'
            }
          />

          {total > 0 && (
            <div className="p-4 border-t border-slate-100 bg-slate-50/60">
              <TodoFilters
                filter={filter}
                onFilterChange={setFilter}
                remaining={remaining}
                completedCount={completedCount}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}
        </div>

        <footer className="mt-8 text-center text-sm text-slate-500">
          Double-click a todo to edit it. Your list is saved locally.
        </footer>
      </div>
    </div>
  );
}
