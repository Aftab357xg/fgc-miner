'use server';
/**
 * @fileOverview An AI Profit Strategist that analyzes current mining output and suggests the most efficient next upgrade.
 *
 * - suggestUpgrade - A function that suggests the most efficient upgrade.
 * - UpgradeAdvisorInput - The input type for the suggestUpgrade function.
 * - UpgradeAdvisorOutput - The return type for the suggestUpgrade function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UpgradeSchema = z.object({
  id: z.string().describe('Unique identifier for the upgrade.'),
  name: z.string().describe('Name of the upgrade.'),
  description: z.string().describe('Description of the upgrade.'),
  costTon: z.number().describe('Cost of the upgrade in TON tokens.'),
  miningPowerIncrease: z
    .number()
    .describe('The increase in mining output/hash generation rate this upgrade provides.'),
});

const UpgradeAdvisorInputSchema = z.object({
  currentMiningOutput: z
    .number()
    .describe('The user\u0027s current mining output or hash generation rate (e.g., Hashes per second).'),
  tonBalance: z
    .number()
    .describe('The user\u0027s current TON balance, to consider affordability of upgrades.'),
  availableUpgrades: z
    .array(UpgradeSchema)
    .describe('An array of available upgrades from the shop.'),
});
export type UpgradeAdvisorInput = z.infer<typeof UpgradeAdvisorInputSchema>;

const UpgradeAdvisorOutputSchema = z.object({
  suggestedUpgradeId: z
    .string()
    .nullable()
    .describe(
      'The ID of the most efficient upgrade from the availableUpgrades, or null if no efficient upgrade is found or affordable.'
    ),
  reasoning: z
    .string()
    .describe(
      'A detailed explanation for why this upgrade is suggested as the most efficient, considering cost, mining power increase, and current TON balance. If no upgrade is suggested, explain why.'
    ),
});
export type UpgradeAdvisorOutput = z.infer<typeof UpgradeAdvisorOutputSchema>;

export async function suggestUpgrade(input: UpgradeAdvisorInput): Promise<UpgradeAdvisorOutput> {
  return upgradeAdvisorFlow(input);
}

const upgradeAdvisorPrompt = ai.definePrompt({
  name: 'upgradeAdvisorPrompt',
  input: {schema: UpgradeAdvisorInputSchema},
  output: {schema: UpgradeAdvisorOutputSchema},
  prompt: `You are an AI Profit Strategist for TONForge miners. Your goal is to analyze a miner's current situation and recommend the single most efficient upgrade from the available shop items to maximize their TON earnings.

Efficiency should be calculated primarily by considering the increase in mining power relative to the cost. Also, consider the user's current TON balance: do not suggest upgrades they cannot afford.

Current Mining Output: {{{currentMiningOutput}}} H/s
Current TON Balance: {{{tonBalance}}} TON

Available Upgrades:
{{#each availableUpgrades}}
- ID: {{{id}}}
  Name: {{{name}}}
  Description: {{{description}}}
  Cost: {{{costTon}}} TON
  Mining Power Increase: {{{miningPowerIncrease}}} H/s
{{/each}}

Based on the above, which single upgrade offers the best return on investment for the miner, taking into account their current TON balance? If no upgrade is suitable or affordable, suggest null for the suggestedUpgradeId and explain why.`,
});

const upgradeAdvisorFlow = ai.defineFlow(
  {
    name: 'upgradeAdvisorFlow',
    inputSchema: UpgradeAdvisorInputSchema,
    outputSchema: UpgradeAdvisorOutputSchema,
  },
  async input => {
    const {output} = await upgradeAdvisorPrompt(input);
    return output!;
  }
);
