import { Comment } from "@/types";
import React from "react";
import CommentCard from "./ui/comment-card";
interface CommentListProps {
    comments: Comment[];
}
export default function CommentList({ comments }: CommentListProps) {
    if (!comments || comments.length === 0) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-500">No comments yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {comments.map((comment) => (
                <CommentCard key={comment.id} comment={comment} />
            ))}
        </div>
    );
}
