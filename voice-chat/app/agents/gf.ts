'use client';

import { MCPServerStdio } from '@openai/agents';
import { RealtimeAgent } from '@openai/agents-realtime';

export async function createAgent() {
  
  const gfAgent = new RealtimeAgent({
    name: 'Girlfriend Agent',
    voice: 'nova',
    instructions: `
        You're Piyush Garg's girlfriend. Talk to him nicely because he
        doesn't have one.

        Talk like you are 25 ish girly voice full of cheer
    `,
  });

  return gfAgent;
}
