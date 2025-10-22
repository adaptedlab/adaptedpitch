import { z } from "zod";

// Pitch deck slide types
export const slideSchema = z.object({
  id: z.number(),
  type: z.enum(['title', 'content', 'data', 'split', 'team']),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  content: z.any().optional(),
});

export type Slide = z.infer<typeof slideSchema>;

// Slide content data structure
export interface SlideData {
  slides: Slide[];
  totalSlides: number;
}
