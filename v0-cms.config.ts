import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: defaultSchema.extend({
        description: z.string().min(1),
        image: fields.image(),
        metrics: z.array(z.string()).default([]),
      }),
    }),
  },
})
