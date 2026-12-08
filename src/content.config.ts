import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
import { toolIds } from './tools';
export const collections = {projects: defineCollection({
  loader: glob({base:'./src/content/projects',pattern:'**/*.md'}),
  schema:z.object({title:z.string(),headline:z.string().optional(),outcome:z.string().optional(),status:z.string().optional(),summary:z.string(),category:z.string(),year:z.number(),order:z.number(),cover:z.string(),tools:z.array(z.enum(toolIds)).default([]),draft:z.boolean().default(false)})
})};
