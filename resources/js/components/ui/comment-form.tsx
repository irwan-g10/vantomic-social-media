import React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "./card";
import { Form } from "@inertiajs/react";
import { Input } from "./input";
import { Textarea } from "./textarea";
import InputError from "../input-error";
import { Button } from "./button";
import { store } from "@/actions/App/Http/Controllers/CommentController";

interface ComentFormProps {
    postId: number;
    onCommentAdded?: () => void;
}

export default function CommentForm({
    postId,
    onCommentAdded,
}: ComentFormProps) {
    return (
        <Card className="rounded-none">
            <CardHeader>
                <CardTitle> Add Comment</CardTitle>
                <CardDescription>
                    Share your thoughts about this post
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form
                    action={store()}
                    className="space-y-4"
                    resetOnSuccess
                    onSuccess={() => onCommentAdded?.()}
                    // options={{ only: ["comments"] }}
                >
                    {({ errors, processing }) => (
                        <>
                            <Input
                                type="hidden"
                                name="post_id"
                                value={postId}
                            />
                            <div className="space-y-1">
                                <Textarea
                                    id="body"
                                    name="body"
                                    placeholder="Write your comment here..."
                                    aria-invalid={!!errors.body}
                                />
                                <InputError message={errors.body} />
                            </div>
                            <Button type="submit" disabled={processing}>
                                {processing
                                    ? "Adding Comment ..."
                                    : "Add Comment"}
                            </Button>
                        </>
                    )}
                </Form>
            </CardContent>
        </Card>
    );
}
