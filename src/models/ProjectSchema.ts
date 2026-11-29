import {z} from "zod";

//Saves time when making consistent display messages for different validation parameters and fields
const fieldErrors = {
    nonempty: (fieldName: string) => `${fieldName} is required`,
    min: (min: number) => `Enter a value longer than ${min-1} characters`,
    max: (max: number) => `Enter a value shorter than ${max+1} characters`,
}

//Project schema for validation
export const ProjectSchema = z.object({
   title: z.string()
       .nonempty(fieldErrors.nonempty("Title"))
       .min(3, fieldErrors.min(3))
       .max(25, fieldErrors.max(25)),
   owner: z.string()
       .nonempty(fieldErrors.nonempty("Owner")),
   status: z.string()
       .nonempty(fieldErrors.nonempty("Status")),
   description: z.string()
       .nonempty(fieldErrors.nonempty("Description"))
       .min(3, fieldErrors.min(3))
       .max(250, fieldErrors.max(250)),
   startDate: z.string().nonempty(fieldErrors.nonempty("Start Date")),
})

export type ProjectType = z.infer<typeof ProjectSchema>