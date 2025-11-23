import { HuggingFaceEmbedding } from '@llamaindex/huggingface';
import { openai } from '@llamaindex/openai';
import { Settings } from 'llamaindex';
import 'dotenv/config';

Settings.llm = openai({
  model: 'gpt-4o-mini',
  apiKey: process.env.OPENAI_API_KEY!,
});

Settings.embedModel = new HuggingFaceEmbedding({
  modelType: 'BAAI/bge-small-en-v1.5',
});

export {};
