import Image from "next/image";
import Link from "next/link";

export namespace HomeLink {
    export type Props = {
        href: string;
        image: string;
    };
}

export function HomeLink(props: Readonly<HomeLink.Props>) {
    return (
        <Link
            href={props.href}
            className="relative flex-1 rounded-xl overflow-hidden opacity-80 hover:opacity-100 transition-all saturate-0 hover:saturate-100"
        >
            <Image src={props.image} alt="" fill objectFit="cover"></Image>
        </Link>
    );
}
