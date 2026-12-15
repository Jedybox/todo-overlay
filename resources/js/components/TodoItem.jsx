import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onRename, onDelete }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(todo.title);

    const startEdit = () => {
        setDraft(todo.title);
        setEditing(true);
    };

    const save = () => {
        const title = draft.trim();
        setEditing(false);
        if (title && title !== todo.title) onRename(todo.id, title);
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') setEditing(false);
    };

    return (
        <li className={`item${todo.is_done ? ' item--done' : ''}`}>
            <input
                type="checkbox"
                className="item__check"
                checked={todo.is_done}
                onChange={() => onToggle(todo)}
                aria-label={`Mark "${todo.title}" as ${todo.is_done ? 'not done' : 'done'}`}
            />

            {editing ? (
                <input
                    className="item__edit"
                    value={draft}
                    maxLength={255}
                    autoFocus
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={save}
                    onKeyDown={onKeyDown}
                />
            ) : (
                <span className="item__title" onDoubleClick={startEdit}>
                    {todo.title}
                </span>
            )}

            <div className="item__actions">
                {!editing && (
                    <button type="button" className="btn-text" onClick={startEdit}>
                        Edit
                    </button>
                )}
                <button
                    type="button"
                    className="btn-text btn-text--danger"
                    onClick={() => onDelete(todo.id)}
                >
                    Delete
                </button>
            </div>
        </li>
    );
}
