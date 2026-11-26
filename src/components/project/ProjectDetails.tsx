import {LabelledBox} from "../base/LabelledBox.tsx";

const inputStyles = `
    w-11/12 m-1
    text-text-primary
    focus:bg-bg-secondary
    border-text-secondary
    hover:border-bg-secondary
    focus:border-bg-secondary
    bg-transparent
    rounded-lg border-2
    p-0.5 pr-2
    outline-none
    text-right
    placeholder:text-text-secondary
`;

export function ProjectDetails() {
    return (
        <>
            <LabelledBox
                label={"Project Details"}
                style={{width: "64em", margin: "0", minHeight: "100vh", height: "auto"}}>

                <div className="flex justify-between pt-2 pb-2 border-b-2 border-text-secondary">
                    <div className="w-full inline-flex">
                        <span><input className="text-2xl w-10/12 m-1
                        text-text-primary
                        focus:bg-bg-secondary
                        border-text-secondary
                        hover:border-bg-secondary
                        focus:border-bg-secondary
                        bg-transparent
                        rounded-lg border-2
                        p-1 pl-2
                        outline-none
                        placeholder:text-text-secondary"
                        placeholder={"Title"}/></span>
                    </div>
                    <div className="justify-end text-right">
                        <div><input
                            className={inputStyles}
                            placeholder={"Owner"}/></div>
                        <div><input
                            className={inputStyles}
                            placeholder={"Status"}/></div>
                        <div><input
                            type="date"
                            className={inputStyles}
                            placeholder={"Owner"}/></div>

                    </div>
                </div>
                <div className="p-3">Description</div>
            </LabelledBox>
        </>
    )
}