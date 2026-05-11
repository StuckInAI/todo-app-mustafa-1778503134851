import { useState, useRef, useEffect } from 'react';
import styles from './TodoItem.module.css';
import type { Todo } from '@/types';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleEditStart = () => {
    setEditValue(todo.text);
    setEditing(true);
  };

  const handleEditSave = () => {
    onEdit(todo.id, editValue);
    setEditing(false);
  };

  const handleEditCancel = () => {
    setEditValue(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  };

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <div className={styles.editRow}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEditSave}
          />
          <button className={clsx(styles.iconBtn, styles.saveBtn)} onMouseDown={handleEditSave} title="Save">
            <Check size={15} strokeWidth={2.5} />
          </button>
          <button className={clsx(styles.iconBtn, styles.cancelBtn)} onMouseDown={handleEditCancel} title="Cancel">
            <X size={15} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <span
          className={styles.text}
          onDoubleClick={handleEditStart}
          title="Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      {!editing && (
        <div className={styles.actions}>
          <button
            className={clsx(styles.iconBtn, styles.editBtn)}
            onClick={handleEditStart}
            title="Edit task"
          >
            <Pencil size={14} />
          </button>
          <button
            className={clsx(styles.iconBtn, styles.deleteBtn)}
            onClick={() => onDelete(todo.id)}
            title="Delete task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </li>
  );
}
