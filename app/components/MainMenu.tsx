"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export function MainMenu(props: Readonly<MainMenu.Props>) {
    return (
        <nav>
            <ul className="flex justify-end pr-8">{props.children}</ul>
        </nav>
    );
}

export namespace MainMenu {
    export type Props = PropsWithChildren<{}>;
}

export namespace MainMenuLink {
    export type Props = Readonly<{
        path: string;
        children: React.ReactNode;
    }>;
}

export function MainMenuLink(props: Readonly<MainMenuLink.Props>) {
    const pathname = usePathname();

    return (
        <li>
            <NextLink
                href={props.path}
                className={twMerge(
                    "block p-8 py-12 text-xl hover:opacity-100 opacity-50",
                    pathname === props.path ? "opacity-100" : ""
                )}
            >
                {props.children}
            </NextLink>
        </li>
    );
}
