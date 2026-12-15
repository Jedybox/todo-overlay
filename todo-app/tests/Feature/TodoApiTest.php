<?php

namespace Tests\Feature;

use App\Models\Todo;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TodoApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_create_and_list_todos(): void
    {
        $this->postJson('/api/todos', ['title' => 'Buy milk'])
            ->assertCreated()
            ->assertJsonFragment(['title' => 'Buy milk', 'is_done' => false]);

        $this->getJson('/api/todos')->assertOk()->assertJsonCount(1);
    }

    public function test_title_is_required(): void
    {
        $this->postJson('/api/todos', ['title' => ''])->assertUnprocessable();
    }

    public function test_done_todo_stays_in_list(): void
    {
        $todo = Todo::create(['title' => 'Write report']);

        $this->patchJson("/api/todos/{$todo->id}", ['is_done' => true])
            ->assertOk()
            ->assertJsonFragment(['is_done' => true]);

        $this->getJson('/api/todos')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonFragment(['is_done' => true]);
    }

    public function test_can_rename_and_delete(): void
    {
        $todo = Todo::create(['title' => 'Old']);

        $this->putJson("/api/todos/{$todo->id}", ['title' => 'New'])
            ->assertOk()
            ->assertJsonFragment(['title' => 'New']);

        $this->deleteJson("/api/todos/{$todo->id}")->assertNoContent();
        $this->assertDatabaseCount('todos', 0);
    }
}
