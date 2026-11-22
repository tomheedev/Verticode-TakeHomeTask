import "../../styles/base-form.css"
import {IProject} from "../../models/Project.ts";
import {SubmitHandler, useForm} from "react-hook-form";
import {BaseForm} from "../base/BaseForm.tsx";
import {LabelledBox} from "../base/LabelledBox.tsx";

interface ProjectFormProps {
    onSubmit: SubmitHandler<IProject>;
}

export function ProjectForm(props: ProjectFormProps) {
    const { register, handleSubmit } = useForm<IProject>();

    return (
        <>
            <LabelledBox label={"Create a Project"}>
                <BaseForm
                    submitText={"Create"}
                    onSubmit={handleSubmit(props.onSubmit)}>
                    <input {...register("title")} type="text" placeholder="Project title" />
                    <input {...register("owner")} type="text" placeholder="Project owner" />
                    <input className={"large"} {...register("description")} type="text" placeholder="Project description" />
                </BaseForm>
            </LabelledBox>
        </>
    )
}