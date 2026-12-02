<?php

namespace Database\Seeders;

use App\Models\Comment;
use App\Models\Like;
use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = User::factory(10)->has(Post::factory()->count(3))->create();

        $posts = Post::all();
        Comment::factory(100)->create([
            'user_id' => fn() => $users->random()->id,
            'post_id' => fn() => $posts->random()->id
        ]);

        foreach ($users as $user) {
            $randomPost = $posts->random(rand(5, 10));
            foreach ($randomPost as $post) {
                Like::create([
                    'user_id' => $user->id,
                    'post_id' => $post->id
                ]);
            }
        }
        // Post::factory(20)->create([
        //     'user_id' => fn() => $users->random()->id
        // ]);


        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        //     ]);
    }
}
