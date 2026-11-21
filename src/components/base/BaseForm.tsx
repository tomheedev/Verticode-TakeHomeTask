import "../../styles/base-form.css"
import {ReactNode} from "react";

interface BaseFormProps {
    title?: string;
    children?: ReactNode;
    submitText?: string;
    onSubmit: () => void;
}

/*Reusable base form takes arguments which define the input elements rendered in the form body*/
export function BaseForm(props: BaseFormProps) {
    return (
        <form onSubmit={props.onSubmit} className="form-wrapper">
            <div className="form-title">
                {props.title}
            </div>
            <div className="form-body">
                {props.children}
            </div>
            <div className="form-submission">
                <button className={"primary"} type="submit">{props.submitText ? props.submitText : "Submit"}</button>
            </div>
        </form>
    )
}