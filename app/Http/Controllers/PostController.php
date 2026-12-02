<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('posts/index', [
            // 'posts' => Post::with('user')->withCount('likes')->latest()->get()
            'posts' => Inertia::scroll(
                fn() => Post::with('user')
                    ->withCount('likes')
                    ->withCount('comments')
                    ->latest()
                    ->cursorPaginate(10)
            )

        ]);
    }
    public function show(string $id): Response
    {
        $post = Post::with('user')->findOrFail($id);
        return Inertia::render('posts/show', [
            'post' => $post,
            'can' => [
                'update' => Auth::check() && Auth::user()->can('update', $post),
                'delete' => Auth::check() && Auth::user()->can('delete', $post),
            ],
            'comments' => Inertia::scroll(
                fn() => $post->comments()
                    ->with('user')
                    ->latest()
                    ->cursorPaginate(3)
            ),
            'comments_count' => Inertia::defer(fn() => $post->comments()->count()),
            'likes' => Inertia::defer(
                fn() => [
                    'count' => $post->likes()->count(),
                    // 'user_has_liked' => $post->likes()->where([
                    //     'ip_address' => request()->ip(),
                    //     'user_agent' => request()->userAgent()
                    // ])->exists()
                    'user_has_liked' => Auth::check() ?
                        $post->likes()->where('user_id', Auth::id())->exists() : false,

                ]

            )
        ]);
    }
    public function create(): Response
    {
        Gate::authorize('create', Post::class);
        return Inertia::render('posts/create');
    }
    public function edit(Post $post): Response
    {
        Gate::authorize('update', $post);
        return Inertia::render('posts/edit', [
            'post' => $post
        ]);
    }
    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('create', Post::class);

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:255',
            'body' => 'required|string|min:10|max:255',
        ]);

        Post::create([
            ...$validated,
            'user_id' => $request->user()->id
        ]);
        // Post::create([...$validated, 'user_id' => User::inRandomOrder()->first()->id]);
        //validate

        return redirect('/posts')->with('success', 'Post created successfully.');
    }
    public function update(Post $post, Request $request): RedirectResponse
    {
        // dd($request->all());
        Gate::authorize('update', $post);

        $validated = $request->validate([
            'title' => 'required|string|min:3|max:255',
            'body' => 'required|string|min:10|max:255',
        ]);

        $post->update(
            $validated,
        );


        return redirect()->route('posts.show', $post)->with('success', 'Post updated successfully.');
    }

    public function destroy(Post $post): RedirectResponse
    {
        Gate::authorize('delete', $post);

        $post->delete();

        return redirect()->route('posts.index')->with('success', 'Post deleted successfully.');
    }
}
