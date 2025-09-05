"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { Click } from "../components/Click";
import { Riddle } from "../components/Riddle";

type RevealContextValue = {
    isRevealed: boolean;
    reveal(): void;
};

const RevealContext = createContext<RevealContextValue | null>(null);

const typeToChallenge = {
    riddle: Riddle,
    click: Click
};

export namespace Reveal {
    type Challenge<TType extends string> = {
        type: TType;
    };

    type RiddleChallenge = {
        challenge: Challenge<"riddle"> & Riddle.Props;
    };

    type ClickChallenge = {
        challenge: Challenge<"click"> & Click.Props;
    };

    export type Props = PropsWithChildren<RiddleChallenge | ClickChallenge>;
}

export function Reveal(props: Readonly<Reveal.Props>) {
    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <RevealContext.Provider
            value={{
                isRevealed,
                reveal: setIsRevealed.bind(null, true)
            }}
        >
            {props.children}
        </RevealContext.Provider>
    );
}

export function useReveal() {
    const context = useContext(RevealContext);

    if (!context) {
        throw new Error("RevealContext not found");
    }

    return context;
}
