<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Requests\UpdateCommentRequest;
use App\Models\User;

class CommentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCommentRequest $request)
    {
        // dd($request->user()->id);
        $validated = $request->validated();

        Comment::create([
            ...$validated,
            'user_id' => $request->user()->id
        ]);
        // // Comment::create([
        // //     ...$validated,
        // //     'user_id' => User::inRandomOrder()->first()->id
        // // ]);

        return redirect()->back();
    }
}
