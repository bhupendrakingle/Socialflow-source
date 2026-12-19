import { getBrandName } from '@gitroom/helpers/utils/brand';
import { Metadata } from 'next';
import { Agent } from '@gitroom/frontend/components/agents/agent';
import { AgentChat } from '@gitroom/frontend/components/agents/agent.chat';
export const metadata: Metadata = {
  title: `${getBrandName()} - Agent`,
  description: '',
};
export default async function Page() {
  return (
    <AgentChat />
  );
}
