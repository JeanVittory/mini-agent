import '../config/index';
import { VectorStoreIndex } from 'llamaindex';
import { sfBudgetDocument } from '../utils/reader';

export const index = await VectorStoreIndex.fromDocuments(sfBudgetDocument);
