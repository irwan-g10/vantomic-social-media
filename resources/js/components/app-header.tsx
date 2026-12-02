import React from "react";
import AppHeaderLogo from "./app-header-logo";
import AppHeaderLink from "./app-header-link";
import { Link, usePage } from "@inertiajs/react";
import { Button } from "./ui/button";
import { create, index } from "@/actions/App/Http/Controllers/PostController";
import home from "@/routes/home";
import about from "@/routes/about";
import { PageProps } from "@/types";
import { create as loginPage } from "@/actions/App/Http/Controllers/LoginController";
import UserDropdown from "./ui/user-dropdown";

export default function AppHeader() {
    const { auth } = usePage<PageProps>().props;

    return (
        <header>
            <div className="max-w-4xl mx-auto p-4">
                <nav className="flex items-center justify-between">
                    <AppHeaderLogo />
                    <div className="flex space-x-6 items-center">
                        {auth.can.post.create && (
                            <Button>
                                <Link href={create()}>Add Post</Link>
                            </Button>
                        )}
                        <AppHeaderLink href={home.index().url}>
                            Home
                        </AppHeaderLink>
                        <AppHeaderLink href={about.index().url}>
                            About
                        </AppHeaderLink>
                        <AppHeaderLink href={index().url}>Posts</AppHeaderLink>

                        {auth.user ? (
                            <UserDropdown />
                        ) : (
                            <Button>
                                <Link href={loginPage()}>Sign In</Link>
                            </Button>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}
