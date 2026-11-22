import {CSSProperties, ReactNode, useState} from "react";

interface InlineEditableProps {
    text: string;
    placeholder?: string;
    children: ReactNode;
    style?: CSSProperties;

}

export function InlineEditable(props: InlineEditableProps) {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <section {...props}>
            {isEditing ? (
               <div onBlur={() => setIsEditing(false)}>
                   {props.children}
               </div>
            ) : (
                <div onClick={() => setIsEditing(true)}>
                    <span style={{whiteSpace: "pre-wrap", color: "var(--text-static)"}}>
                        {props.text || props.placeholder || "Click to edit"}
                    </span>
                </div>
            )}
        </section>
    )
}