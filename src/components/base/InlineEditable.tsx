import {CSSProperties, ReactNode, useEffect, useState} from "react";

interface InlineEditableProps {
    text: string;
    placeholder?: string;
    children: ReactNode;
    isEditable?: boolean;
    style?: CSSProperties;
}

type FieldState = "isInactive" | "isActive" | "isEditing";

export function InlineEditable(props: InlineEditableProps) {
    const [fieldState, setFieldState] = useState<FieldState>("isActive");

    //Not sure about this...
    useEffect(() => {
        if (props.isEditable && fieldState == "isInactive") {
            setFieldState("isActive");
        } else if (!props.isEditable && fieldState == "isActive") {
            setFieldState("isInactive");
        }
    }, [fieldState, props.isEditable]);

    return (
        <section {...props}>
            {
                {
                    'isInactive':
                    <div>
                        <span style={{whiteSpace: "pre-wrap", color: "var(--text-static)"}}>
                            {props.text}
                        </span>
                    </div>,
                    'isActive':
                    <div className="flex items-center gap-2"
                        style={{boxSizing: "border-box", padding: "0px 5px 0px 5px", border: "2px solid var(--text-muted)", width: "100%"}}
                        onClick={() => setFieldState("isEditing")}>
                        <span style={{whiteSpace: "pre-wrap", color: "var(--text-static)"}}>
                            {props.text || props.placeholder || "Click to edit"}
                        </span>
                    </div>,
                    'isEditing':
                    <div onBlur={() => setFieldState("isActive")}>
                        {props.children}
                    </div>
                } [fieldState]
            }
        </section>
    )
}

{/*{isEditing ? (*/}
{/*   <div onBlur={() => setIsEditing(false)}>*/}
{/*       {props.children}*/}
{/*   </div>*/}
{/*) : (*/}
{/*    <div style={{boxSizing: "border-box", padding: "0px 5px 0px 5px", border: "2px solid var(--text-muted)", width: "fit-content"}} onClick={() => setIsEditing(true)}>*/}
{/*        <span style={{whiteSpace: "pre-wrap", color: "var(--text-static)"}}>*/}
{/*            {props.text || props.placeholder || "Click to edit"}*/}
{/*        </span>*/}
{/*    </div>*/}
{/*)}*/}