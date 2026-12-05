import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cenas = defineCollection({
  loader: glob({ base: './src/content/cenas', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    numero: z.number(),
    fecha: z.coerce.date(),
    titulo: z.string().optional(),
    menu: z.union([z.string(), z.array(z.string())]),
    localizacion: z.string(),
    portada: z.string(),
    piezas: z.array(z.object({
      id: z.string(),
      tipo: z.enum(['menu', 'mantel', 'servilleta', 'otro']),
      titulo: z.string().optional(),
      imagen: z.string(),
      soporte: z.string().optional(),
      tecnica: z.string().optional(),
      polo: z.string().optional(),
    })),
  }),
});

export const collections = { cenas };
