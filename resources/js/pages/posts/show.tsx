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
import PostActionDropdown from "@/components/ui/post-action-dropdown";
import AppLayout from "@/layouts/app-layout";
import { Comment, Post, PostLikesData } from "@/types";
import {
    Deferred,
    InfiniteScroll,
    Link,
    router,
    usePage,
    usePoll,
} from "@inertiajs/react";
import { MessageCircleMore } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { toast } from "sonner";

interface PostsShowProps {
    post: Post;
    comments: {
        data: Comment[];
    };
    likes: PostLikesData;
    comments_count?: number;
    can: {
        update: boolean;
        delete: boolean;
    };
}

export default function PostShow({
    post,
    comments,
    likes,
    comments_count,
    can,
}: PostsShowProps) {
    const commentsSectionRef = useRef<HTMLDivElement>(null);
    const commentCountRef = useRef(comments_count ?? 0);
    const iAmWritingComment = useRef(false);

    const { url } = usePage();
    console.log(comments_count);

    const scrollToComments = () =>
        commentsSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

    usePoll(3_000, {
        only: ["comments_count", "likes"],
    });

    useEffect(() => {
        // Current  length of comments []
        const newCommentCount = comments_count ?? 0;

        if (
            newCommentCount > commentCountRef.current &&
            commentCountRef.current > 0 &&
            !iAmWritingComment.current
        ) {
            toast("New Comment Available", {
                duration: 6_000,
                action: {
                    label: "View Comments",
                    onClick: () => {
                        router.visit(url, {
                            only: ["comments"],
                            reset: ["comments"],
                            preserveScroll: false,
                            onSuccess: () => scrollToComments(),
                        });
                    },
                },
            });
        }

        commentCountRef.current = newCommentCount;
        iAmWritingComment.current = false;
    }, [comments_count]);

    const handleCommentAdded = () => {
        iAmWritingComment.current = true;
        toast("Comment has been added", {
            description: "Your comment has already live and visible",
        });

        router.visit(url, {
            only: ["comments"],
            reset: ["comments"],
            preserveState: true,
        });
    };
    return (
        <AppLayout>
            <div className="space-y-6">
                <Card className="rounded-none">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div>
                                <CardTitle className="tet-2xl">
                                    {post.title}
                                </CardTitle>
                                <CardDescription>
                                    By {post.user.name} on{" "}
                                    {new Date(
                                        post.created_at,
                                    ).toLocaleDateString()}
                                </CardDescription>
                            </div>
                            <PostActionDropdown
                                postId={post.id}
                                canUpdate={can.update}
                                canDelete={can.delete}
                            />
                        </div>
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
                            <div className="flex gap-2">
                                <LikeButton
                                    count={likes?.count}
                                    post_id={post.id}
                                    liked={likes?.user_has_liked}
                                />
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <MessageCircleMore
                                        size={16}
                                        className="text-gray-400"
                                    />
                                    <span>{comments_count}</span>
                                </div>
                            </div>
                        </Deferred>
                    </CardContent>
                </Card>
                <CommentForm
                    postId={post.id}
                    onCommentAdded={handleCommentAdded}
                />
                {/* <div ref={commentsSectionRef}> */}
                <div ref={commentsSectionRef}>
                    <InfiniteScroll data="comments">
                        <CommentList comments={comments.data} />
                    </InfiniteScroll>
                </div>
                {/* </div> */}
            </div>
        </AppLayout>
    );
}
