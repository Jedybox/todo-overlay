<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Todo;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class TodoController extends Controller
{
    /** GET /api/todos — open tasks first, completed tasks stay in the list below them. */
    public function index(): JsonResponse
    {
        $todos = Todo::orderBy('is_done')->orderByDesc('id')->get();

        return response()->json($todos);
    }

    /** POST /api/todos */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
        ]);

        $todo = Todo::create($data);

        return response()->json($todo->fresh(), 201);
    }

    /** GET /api/todos/{todo} */
    public function show(Todo $todo): JsonResponse
    {
        return response()->json($todo);
    }

    /** PUT|PATCH /api/todos/{todo} — rename and/or mark done/undone. */
    public function update(Request $request, Todo $todo): JsonResponse
    {
        $data = $request->validate([
            'title'   => ['sometimes', 'required', 'string', 'max:255'],
            'is_done' => ['sometimes', 'required', 'boolean'],
        ]);

        $todo->update($data);

        return response()->json($todo->fresh());
    }

    /** DELETE /api/todos/{todo} */
    public function destroy(Todo $todo): Response
    {
        $todo->delete();

        return response()->noContent();
    }
}
