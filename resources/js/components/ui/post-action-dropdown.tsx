import React, { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./dropdown-menu";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "./button";
import { Link, router } from "@inertiajs/react";
import {
    destroy,
    edit,
    update,
} from "@/actions/App/Http/Controllers/PostController";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "./alert-dialog";
import { toast } from "sonner";

interface PostActionDropdownProps {
    postId: number;
    canUpdate: boolean;
    canDelete: boolean;
}

export default function PostActionDropdown({
    postId,
    canUpdate,
    canDelete,
}: PostActionDropdownProps) {
    const [alertOpen, setAlertOpen] = useState(false);
    const handleDelete = () => {
        router.delete(destroy(postId), {
            onSuccess: () => {
                toast("Post deleted successfully");
            },
        });
        setAlertOpen(false);
    };
    if (!canUpdate && !canDelete) {
        return null;
    }

    return (
        <div>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <MoreVertical className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {canUpdate && (
                        <DropdownMenuItem>
                            <Link
                                href={edit(postId)}
                                className="flex items-center gap-2"
                            >
                                <Pencil /> Edit Post
                            </Link>
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuItem
                        onClick={(e) => {
                            e.preventDefault();
                            setAlertOpen(true);
                        }}
                    >
                        <Trash2 />
                        Delete Post
                    </DropdownMenuItem>
                    {/* {canDelete && ( */}
                    {/* )} */}
                </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialog open={alertOpen}>
                {/* <AlertDialogTrigger></AlertDialogTrigger> */}
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permantly
                            delete your post and remove all associated comments
                            and likes.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setAlertOpen(false)}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete}>
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
