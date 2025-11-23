import { SimpleDirectoryReader } from '@llamaindex/readers/directory';

const reader = new SimpleDirectoryReader();
export const sfBudgetDocument = await reader.loadData('data');
