import './config/index';
import { agent } from '@llamaindex/workflow';
import { tools } from './tools/index.js';

async function main() {
  const ragAgent = agent({ tools });
  const agentResponse = await ragAgent.run("What's the budget of San Francisco in 2023-2024?");
  console.log('Agent Response:', agentResponse.data);
}

main().catch((error) => console.log(error));
