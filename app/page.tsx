import { HomeLink } from "./components/HomeLink";

export default function Home() {
    return (
        <div className="flex gap-20">
            <HomeLink href="/search" image="/images/search.jpg" />
            <HomeLink href="/connections" image="/images/jigsaw.jpg" />
            <HomeLink href="/riddle" image="/images/interrogation.jpg" />
        </div>
    );
}
