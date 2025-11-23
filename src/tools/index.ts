import { tool } from 'llamaindex';
import { sumNumberSchema } from '../schemas/index';
import { index } from '../embedding';

const addTool = tool(sumNumberSchema);
const sfBudgetQueryTool = index.queryTool({
  metadata: {
    name: 'sf_budget_query_tool',
    description: 'Use this tool to answer questions about the San Francisco budget document.',
  },
  options: { similarityTopK: 3 },
}) as any;

export const tools = [addTool, sfBudgetQueryTool];
