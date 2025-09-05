import { PropsWithChildren, useState } from "react";

export namespace Riddle {
    export type Props = PropsWithChildren<{
        lines: string[];
        question?: string;
        answer: string;
    }>;
}

export function Riddle(props: Readonly<Riddle.Props>) {
    const [isSolved, setIsSolved] = useState(false);

    if (isSolved) {
        return props.children;
    }

    return (
        <div className="text-3xl leading-24 tracking-wider w-max self-center justify-self-center">
            {props.lines.map((line) => {
                return <p key={line}>{line}</p>;
            })}
            <div className="flex gap-8">
                {props.question && <p>{props.question}</p>}
                <input
                    type="text"
                    className="bg-neutral-50 flex-1 text-center outline-0 border border-neutral-100 shadow-inner rounded-xl"
                    onChange={(e) => {
                        setIsSolved(
                            e.currentTarget.value
                                .trim()
                                .toLowerCase()
                                .startsWith(props.answer.toLowerCase())
                        );
                    }}
                />
            </div>
        </div>
    );
}
