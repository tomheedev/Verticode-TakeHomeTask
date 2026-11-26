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
                <>
                    {props.children}
                </>
                :
                <div>
                    <span>
                        {props.text || props.placeholder}
                    </span>
                </div>
            }
        </section>
    )
}