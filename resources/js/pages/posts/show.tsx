import CommentList from "@/components/comment-list";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import CommentCard from "@/components/ui/comment-card";
import CommentForm from "@/components/ui/comment-form";
import LikeButton from "@/components/ui/like-button";
import AppLayout from "@/layouts/app-layout";
import { Comment, Post, PostLikesData } from "@/types";
import { Deferred, Link, usePoll } from "@inertiajs/react";
import React, { useEffect, useRef } from "react";
import { toast } from "sonner";

interface PostsShowProps {
    post: Post;
    comments: Comment[];
    likes: PostLikesData;
}

export default function PostShow({ post, comments, likes }: PostsShowProps) {
    const commentsSectionRef = useRef<HTMLDivElement>(null);
    const commentCountRef = useRef(comments?.length ?? 0);
    const iAmWritingComment = useRef(false);

    const scrollToComments = () =>
        commentsSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

    usePoll(3_000, {
        only: ["comments", "likes"],
    });

    useEffect(() => {
        // Current  length of comments []
        const newCommentCount = comments?.length ?? 0;

        if (
            newCommentCount > commentCountRef.current &&
            commentCountRef.current > 0 &&
            !iAmWritingComment.current
        ) {
            toast("New Comment Available", {
                duration: 6_000,
                action: {
                    label: "View Comments",
                    onClick: scrollToComments,
                },
            });
        }

        commentCountRef.current = newCommentCount;
        iAmWritingComment.current = false;
    }, [comments]);

    const handleCommentAdded = () => {
        iAmWritingComment.current = true;
        toast("Comment has been added", {
            description: "Your comment has already live and visible",
        });
    };
    return (
        <AppLayout>
            <div className="space-y-6">
                <Card className="rounded-none">
                    <CardHeader>
                        <CardTitle className="tet-2xl">{post.title}</CardTitle>
                        <CardDescription>
                            By {post.user.name} on{" "}
                            {new Date(post.created_at).toLocaleDateString()}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-gray-700 whitespace-pre-wrap">
                            {post.body}
                        </p>
                        <Deferred
                            data="likes"
                            fallback={
                                <LikeButton
                                    count={likes?.count}
                                    post_id={post.id}
                                    liked={likes?.user_has_liked}
                                    isLoading={!likes}
                                />
                            }
                        >
                            <LikeButton
                                count={likes?.count}
                                post_id={post.id}
                                liked={likes?.user_has_liked}
                            />
                        </Deferred>
                    </CardContent>
                </Card>
                <CommentForm
                    postId={post.id}
                    onCommentAdded={handleCommentAdded}
                />
                <div ref={commentsSectionRef}>
                    <Deferred
                        data="comments"
                        fallback={<CommentList comments={comments ?? []} />}
                    >
                        <CommentList comments={comments ?? []} />
                    </Deferred>
                </div>
            </div>
        </AppLayout>
    );
}
