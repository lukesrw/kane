import { ReactNode } from "react";

export namespace Click {
    export type Props = {
        $Component: ReactNode;
    };
}

export function Click(props: Readonly<Click.Props>) {
    return props.$Component;
}
