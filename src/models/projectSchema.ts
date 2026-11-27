import {z} from "zod";

export const projectSchema = z.object({
   title: z.string(),
   owner: z.string(),
   status: z.string(),
   description: z.string(),
   startDate: z.string(),
})

export type ProjectType = z.infer<typeof projectSchema>

export interface IProject extends ProjectType {id: string | undefined}