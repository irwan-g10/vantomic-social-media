import { destroy as logout } from "@/actions/App/Http/Controllers/LoginController";
import { PageProps } from "@/types";
import { router, usePage } from "@inertiajs/react";
import React from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./dropdown-menu";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";

interface UserDropdownProps {}
export default function UserDropdown() {
    const { auth } = usePage<PageProps>().props;

    const handleLogout = () => {
        router.post(logout().url);
    };

    if (!auth.user) return null;

    return (
        <div>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100 transition-colors">
                    <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center text-gray-600 text-sm font-bold shrink-0">
                        {auth.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col items-start">
                        <p className="text-sm font-medium leading-none">
                            {auth.user.name}
                        </p>
                        <p className="text-xs font-medium leading-none text-muted-foreground">
                            {auth.user.email}
                        </p>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem>
                        <User />
                        Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Settings />
                        Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onClick={handleLogout}
                        className="cursor-pointer"
                    >
                        <LogOut />
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
