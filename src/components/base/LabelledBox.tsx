import "../../styles/labelled-box.css"
import {CSSProperties, ReactNode} from "react";

interface LabelledBoxProps {
    label?: string;
    children?: ReactNode;
    style?: CSSProperties;
}

export function LabelledBox(props: LabelledBoxProps) {
    return(
        <div style={props.style} className="box">
            <div className="box-label">{props.label}</div>
            <hr/>
            <div className="box-content">
                {props.children}
            </div>
        </div>
    )
}