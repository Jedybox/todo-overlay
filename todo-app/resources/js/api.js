const BASE = '/api/todos';

async function request(url, options = {}) {
    const res = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            ...(options.headers || {}),
        },
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || `Request failed (${res.status})`);
    }

    return res.status === 204 ? null : res.json();
}

export const listTodos = () => request(BASE);

export const createTodo = (title) =>
    request(BASE, { method: 'POST', body: JSON.stringify({ title }) });

export const updateTodo = (id, changes) =>
    request(`${BASE}/${id}`, { method: 'PATCH', body: JSON.stringify(changes) });

export const deleteTodo = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
