import {CSSProperties, ReactNode} from "react";

interface InlineEditableProps {
    text: string;
    placeholder?: string;
    children: ReactNode;
    isActive?: boolean;
    style?: CSSProperties;
}

export function InlineEditable(props: InlineEditableProps) {
    return (
        <section {...props}>
            { props.isActive ?
                <div>
                    {props.children}
                </div>
                :
                <div>
                    <span style={{whiteSpace: "pre-wrap"}}>
                        {props.text}
                    </span>
                </div>
            }
        </section>
    )
}