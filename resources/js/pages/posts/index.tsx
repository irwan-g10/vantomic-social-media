import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import AppLayout from "@/layouts/app-layout";
import { Post } from "@/types";
import { InfiniteScroll, Link } from "@inertiajs/react";
import { Heart, MessageCircleMore } from "lucide-react";
import React from "react";

interface PostsIndexProps {
    posts: {
        data: Post[];
    };
}

export default function PostIndex({ posts }: PostsIndexProps) {
    console.log(posts);
    return (
        <AppLayout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
                {posts.data.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No Post Found</p>
                    </div>
                ) : (
                    <InfiniteScroll data="posts">
                        {posts.data.map((post) => (
                            <Card
                                key={post.id}
                                className="rounded-none border-b-0 last:border-b"
                            >
                                <CardHeader>
                                    <CardTitle>
                                        <Link href={`/posts/${post.id}`}>
                                            {post.title}
                                        </Link>
                                    </CardTitle>
                                    <CardDescription>
                                        By {post.user?.name}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent>
                                    <p>
                                        {post.body.substring(0, 200)}
                                        {post.body.length > 200 && "..."}
                                    </p>
                                    <div className="flex gap-2">
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <Heart
                                                size={16}
                                                className="text-gray-400"
                                            />
                                            <span>{post.likes_count}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <MessageCircleMore
                                                size={16}
                                                className="text-gray-400"
                                            />
                                            <span>{post.comments_count}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </InfiniteScroll>
                )}
            </div>
        </AppLayout>
    );
}
