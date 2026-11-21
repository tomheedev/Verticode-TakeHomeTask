import "../../styles/base-form.css"
import {IProject} from "../../types/project.ts";
import {SubmitHandler, useForm} from "react-hook-form";
import {BaseForm} from "../base/BaseForm.tsx";

/*Hook form reduces boilerplate code and allows for easy form validation*/
export function ProjectForm() {
    const { register, handleSubmit } = useForm<IProject>();

    const onSubmit: SubmitHandler<IProject> = async (data) => {
        localStorage.setItem("project", JSON.stringify(data));
        console.log(localStorage.getItem("project"));
    }

    return (
        <>
            <BaseForm
                title={"Create a new project"}
                submitText={"Create"}
                onSubmit={handleSubmit(onSubmit)}>
                <div className="flex justify-between">
                    <input {...register("title")} type="text" placeholder="Project title" />
                    <input {...register("owner")} type="text" placeholder="Project owner" />
                </div>
                <input className={"large"} {...register("description")} type="text" placeholder="Project description" />
            </BaseForm>
        </>
    )
}