import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import AppLayout from "@/layouts/app-layout";
import { Post } from "@/types";
import { Link } from "@inertiajs/react";
import { Heart } from "lucide-react";
import React from "react";

interface PostsIndexProps {
    posts: Post[];
}

export default function PostIndex({ posts }: PostsIndexProps) {
    return (
        <AppLayout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
                {posts.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No Post Found</p>
                    </div>
                ) : (
                    <div>
                        {posts.map((post) => (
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
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Heart
                                            size={16}
                                            className="text-gray-400"
                                        />
                                        <span>{post.likes_count}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
