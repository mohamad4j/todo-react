import {ReactNode} from "react";

export default function UiCard({children} : {children: ReactNode}) {
    return (
        <div className={'w-full bg-surface p-4 lg:p-8 rounded-2xl'}>
            {children}
        </div>
    )
}
