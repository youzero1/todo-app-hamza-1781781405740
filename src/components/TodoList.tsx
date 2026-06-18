import type { Todo } from '@/types';
import TodoItem from '@/components/TodoItem';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  emptyMessage: string;
};

export default function TodoList({ todos, onToggle, onRemove, onUpdate, emptyMessage }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="p-10 text-center text-slate-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
