"use client";

import { CSSProperties, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

export default function Page() {
    const [isSolved, setIsSolved] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [offset, setOffset] = useState({} as CSSProperties);

    useEffect(() => {
        if (isShaking) {
            setInterval(() => {
                const x = Math.random() * 20 - 10;
                const y = Math.random() * 20 - 10;

                setOffset({
                    transform: `translate(${x}px, ${y}px)`
                });
            }, 1e2);
        }
    }, [isShaking]);

    if (isSolved) {
    }

    return (
        <div className="flex flex-col gap-20 w-max h-max self-center justify-self-center">
            {isSolved ? (
                <div className="text-3xl leading-14 transition-all">
                    <p className="max-w-prose mb-4 italic">
                        She stepped into the storm, disoriented by the sheets of
                        water and the shadows it twisted into walls. Then came
                        the croak—low, steady, cutting through the chaos like a
                        compass point. The frog leapt ahead, vanishing into
                        reeds and reappearing just far enough to pull her
                        onward. Every bound was a direction, every pause a
                        warning. By the time she realised, it wasn't chance at
                        all: the creature was leading her out, carving a narrow
                        passage through the flood until the fence line appeared
                        and the world beyond the garden opened wide.
                    </p>
                </div>
            ) : (
                <div
                    className="text-3xl leading-14 transition-all"
                    style={offset}
                >
                    <p className="max-w-prose mb-4 italic">
                        The rain had turned the garden into a murky swamp, and
                        somewhere in the dark a{" "}
                        <span onClick={() => setIsSolved(true)}>frog</span>{" "}
                        croaked like a metronome marking time. Martha stood at
                        the window, watching ripples spread across the pond,
                        feeling that the world was holding its breath for
                        something she couldn't name.
                    </p>
                    <p className="max-w-prose italic">
                        It came to her suddenly, sharp as lightning: there was
                        only{" "}
                        <span
                            onClick={() => setIsShaking(true)}
                            className="cursor-pointer"
                        >
                            ONE
                        </span>{" "}
                        path left, and all the others were illusions. She didn't
                        know if it meant stepping into the storm, or simply
                        letting the moment carry her.
                    </p>
                </div>
            )}
            <div className="text-xl opacity-50">
                {isSolved
                    ? `That's right, it was the frog all along.`
                    : `In the above, only ONE word is the correct solution to this search - and I won't tell you which ONE!`}
            </div>
            <div
                className={twMerge(
                    "text-xl transition-opacity duration-1000",
                    isShaking ? "opacity-50" : "opacity-0"
                )}
            >
                Oh by the way, clicking the word "ONE" makes the paragraphs
                shake the fuck around.
            </div>
        </div>
    );
}
