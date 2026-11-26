

export function ProjectDetails() {
    return (
        <>
            <div className="content-container">
                <span className="flex">
                <div className="w-full pt-8 pl-6 pr-4 space-y-2">
                    <h1>
                        <input className="borderless-input text-2xl w-full"
                               placeholder={"Title"}/>
                    </h1>
                    {/*Description*/}
                    <textarea
                        className="borderless-input bg-bg-secondary w-full resize-none mr-3"
                        placeholder="Project Description"/>
                </div>

                <div className="float-right justify-end space-y-2 flex w-1/4 border-l-2 pl-4 pr-4 pt-8 h-[100vh] border-text-secondary">
                    <div className="meta-data-input-container">
                        <input
                            className="bordered-input"
                            placeholder={"Status"}/>
                        <input
                            className="bordered-input"
                            placeholder={"Owner"}/>
                        <input
                            type="date"
                            className="bordered-input"
                            placeholder={"Owner"}/>
                    </div>
                </div>
                </span>

            </div>
        </>
    )
}