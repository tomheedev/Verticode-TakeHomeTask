import "../../styles/labelled-box.css"
import {CSSProperties, ReactNode} from "react";

interface LabelledBoxProps {
    label?: string;
    children?: ReactNode;
    style?: CSSProperties;
}

export function LabelledBox(props: LabelledBoxProps) {
    return(
        <div style={props.style} className="flex-column box-border m-4 w-3/4 bg-bg-primary h-fit p-5 text-text-primary">
            <div className="box-label">{props.label}</div>
            <hr/>
            <div className="flex-column">
                {props.children}
            </div>
        </div>
    )
}