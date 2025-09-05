"use client";

import YouTube from "react-youtube";
import { Riddle } from "../components/Riddle";

export default function Page() {
    return (
        <Riddle
            lines={[
                "She's tormented hearing a croak, but not a ribbit.",
                "She's frustrated by seeing green, but quite likes gold.",
                "She's often tangled in strings, but never by twine.",
                "She's plagued by a puppetmaster, but without a puppet.",
                "She's vexed when called Miss, but much prefers Mrs.",
                "She's chased by tadpole, but not caught by Poliwag."
            ]}
            answer="Kermit"
            question="What ails her?"
        >
            <YouTube
                videoId="jS5fTzMP_mg"
                className="w-full aspect-video rounded-xl overflow-hidden self-center"
                iframeClassName="w-full h-full"
                opts={{
                    playerVars: {
                        autoplay: 1,
                        controls: 0
                    }
                }}
            />
        </Riddle>
    );
}
