import { z } from 'zod';
import { addNumbers } from '../tools/addNumbers';

export const sumNumberSchema = {
  name: 'addNumbers',
  description: 'Use this function to add two numbers together.',
  parameters: z.object({
    a: z.number().describe('The first number to add'),
    b: z.number().describe('The second number to add'),
  }),
  execute: addNumbers,
};
