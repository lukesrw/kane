"use client";

import { MouseEvent, useCallback, useState } from "react";

export default function Page() {
    const [isSolved, setIsSolved] = useState(false);
    const [question, setQuestion] = useState("What comes next?");

    const onWrongAnswer = useCallback(
        (e: MouseEvent<HTMLButtonElement>) => {
            const button = e.currentTarget;
            button.disabled = true;

            const audio = new Audio(
                isSolved ? "/audio/oh-fuck.mp3" : "/audio/disappointment.mp3"
            );
            audio.volume = 0.5;
            audio.play();

            setQuestion("No, why would it be " + button.innerText + "?!");

            setTimeout(
                () => {
                    button.disabled = false;
                },
                isSolved ? 3e3 : 1e3
            );
        },
        [isSolved]
    );

    return (
        <div className="flex flex-col text-center text-4xl h-max self-center gap-20">
            <div className="flex">
                <div className="flex-1 aspect-square grid place-content-center">
                    {"K".charCodeAt(0) - 64}
                </div>
                <div className="flex-1 aspect-square grid place-content-center">
                    {"E".charCodeAt(0) - 64}
                </div>
                <div className="flex-1 aspect-square grid place-content-center">
                    {"R".charCodeAt(0) - 64}
                </div>
                <div className="flex-1 aspect-square grid place-content-center">
                    {"M".charCodeAt(0) - 64}
                </div>
                <div className="flex-1 aspect-square grid place-content-center">
                    {"I".charCodeAt(0) - 64}
                </div>
                <div className="flex-1 aspect-square grid place-content-center">
                    {isSolved ? "T".charCodeAt(0) - 64 : "?"}
                </div>
            </div>
            <div className="text-center">{question}</div>
            <div className="flex">
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={onWrongAnswer}
                >
                    {"L".charCodeAt(0) - 64}
                </button>
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={onWrongAnswer}
                >
                    {"U".charCodeAt(0) - 64}
                </button>
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={(e) => {
                        const button = e.currentTarget;
                        button.disabled = true;

                        const audio = new Audio("/audio/clapping.mp3");
                        audio.volume = 0.5;
                        audio.play();

                        setQuestion(
                            "Yes, of course it's " + button.innerText + "!"
                        );
                        setIsSolved(true);

                        setTimeout(() => {
                            button.disabled = false;
                        }, 9e3);
                    }}
                >
                    {"T".charCodeAt(0) - 64}
                </button>
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={onWrongAnswer}
                >
                    {"K".charCodeAt(0) - 64}
                </button>
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={onWrongAnswer}
                >
                    {"E".charCodeAt(0) - 64}
                </button>
                <button
                    className="flex-1 aspect-square grid place-content-center hover:bg-neutral-100 cursor-pointer rounded-xl disabled:hover:bg-white disabled:cursor-default"
                    onClick={onWrongAnswer}
                >
                    {"W".charCodeAt(0) - 64}
                </button>
            </div>
        </div>
    );
}
