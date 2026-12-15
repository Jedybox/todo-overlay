import { useEffect, useState } from 'react';
import { createTodo, deleteTodo, listTodos, updateTodo } from '../api';
import TodoItem from './TodoItem';

// Open tasks first (newest on top), completed tasks below — mirrors the server order.
const sortTodos = (items) =>
    [...items].sort((a, b) => Number(a.is_done) - Number(b.is_done) || b.id - a.id);

export default function App() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const run = async (action) => {
        setError('');
        try {
            await action();
        } catch (e) {
            setError(e.message);
        }
    };

    useEffect(() => {
        run(async () => setTodos(await listTodos()));
        setLoading(false);
    }, []);

    const add = (e) => {
        e.preventDefault();
        const value = title.trim();
        if (!value) return;
        run(async () => {
            const created = await createTodo(value);
            setTodos((prev) => sortTodos([created, ...prev]));
            setTitle('');
        });
    };

    const toggle = (todo) =>
        run(async () => {
            const updated = await updateTodo(todo.id, { is_done: !todo.is_done });
            setTodos((prev) => sortTodos(prev.map((t) => (t.id === updated.id ? updated : t))));
        });

    const rename = (id, newTitle) =>
        run(async () => {
            const updated = await updateTodo(id, { title: newTitle });
            setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
        });

    const remove = (id) =>
        run(async () => {
            await deleteTodo(id);
            setTodos((prev) => prev.filter((t) => t.id !== id));
        });

    const remaining = todos.filter((t) => !t.is_done).length;

    return (
        <main className="page">
            <header className="head">
                <h1>To-Do List</h1>
                <p className="head__count">
                    {todos.length === 0
                        ? 'Nothing here yet'
                        : `${remaining} open, ${todos.length - remaining} done`}
                </p>
            </header>

            <form className="add" onSubmit={add}>
                <input
                    className="add__input"
                    placeholder="Add a task"
                    value={title}
                    maxLength={255}
                    onChange={(e) => setTitle(e.target.value)}
                    aria-label="New task"
                />
                <button type="submit" className="btn" disabled={!title.trim()}>
                    Add task
                </button>
            </form>

            {error && (
                <p className="error" role="alert">
                    {error}
                </p>
            )}

            {loading ? (
                <p className="muted">Loading tasks…</p>
            ) : todos.length === 0 ? (
                <p className="muted">Type a task above and press Enter to add it.</p>
            ) : (
                <ul className="list">
                    {todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={toggle}
                            onRename={rename}
                            onDelete={remove}
                        />
                    ))}
                </ul>
            )}
        </main>
    );
}
