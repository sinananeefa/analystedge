'use server';
/**
 * @fileOverview A comprehensive Genkit flow for deep financial analysis of earnings call transcripts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const EarningsCallSummaryInputSchema = z.object({
  transcriptContent: z.string().describe('The full text content of the earnings call transcript.'),
});
export type EarningsCallSummaryInput = z.infer<typeof EarningsCallSummaryInputSchema>;

// Detailed Schemas for Financial Sections
const FinancialDataPoint = z.object({
  period: z.string().describe('e.g., Q3 FY24, FY23'),
  value: z.number().describe('Numerical value in millions or specified currency.'),
});

const PnLSchema = z.object({
  period: z.string(),
  revenue: z.number(),
  ebitda: z.number(),
  netProfit: z.number(),
  margin: z.string(),
});

const RatioSchema = z.object({
  name: z.string().describe('e.g., ROE, Debt/Equity'),
  value: z.string(),
  period: z.string(),
});

const PeerSchema = z.object({
  name: z.string(),
  context: z.string().describe('How they compare to the subject company.'),
});

// Main Output Schema
const EarningsCallSummaryOutputSchema = z.object({
  managementTone: z.enum(['optimistic', 'cautious', 'neutral', 'pessimistic']),
  confidenceLevel: z.enum(['high', 'medium', 'low']),
  keyPositives: z.array(z.string()).max(5),
  keyConcerns: z.array(z.string()).max(5),
  capacityUtilizationTrends: z.string(),
  newGrowthInitiatives: z.array(z.string()).max(5),
  
  // Advanced Analysis Sections
  financials: z.object({
    pnl: z.array(PnLSchema).max(4).describe('Extract historical or guided P&L trends if mentioned.'),
    balanceSheet: z.array(z.object({ item: z.string(), value: z.string() })).max(5).describe('Key balance sheet line items mentioned (Cash, Debt, Assets).'),
    cashFlow: z.array(z.object({ item: z.string(), value: z.string() })).max(5).describe('Operating, Investing, and Financing cash flow highlights.'),
  }),
  ratios: z.array(RatioSchema).max(6),
  peers: z.array(PeerSchema).max(4),
  investors: z.array(z.object({ name: z.string(), mention: z.string() })).max(5),
  forwardGuidance: z.object({
    revenueOutlook: z.string(),
    marginOutlook: z.string(),
    capexOutlook: z.string(),
  }),
});

export type EarningsCallSummaryOutput = z.infer<typeof EarningsCallSummaryOutputSchema>;

const summarizeEarningsCallPrompt = ai.definePrompt({
  name: 'summarizeEarningsCallPrompt',
  input: { schema: EarningsCallSummaryInputSchema },
  output: { schema: EarningsCallSummaryOutputSchema },
  prompt: `You are an expert equity research analyst. Analyze the following transcript and provide a structured, high-fidelity financial report. 

It is vital to extract numerical data for the financials section if present. If exact numbers are not mentioned, provide estimates based on the management commentary or state "Not specified".

Transcript Content:
{{{transcriptContent}}}

Structure your response into:
1. Core Sentiment (Tone/Confidence)
2. Strategic Highlights (Positives, Concerns, Growth)
3. Financial Statements (Extract P&L, Balance Sheet, and Cash Flow highlights)
4. Key Ratios and Metrics
5. Peer Landscape
6. Forward-looking Guidance`
});

export async function summarizeEarningsCall(input: EarningsCallSummaryInput): Promise<EarningsCallSummaryOutput> {
  const { output } = await summarizeEarningsCallPrompt(input);
  if (!output) throw new Error('Failed to generate complete analysis.');
  return output;
}

const earningsCallSummaryFlow = ai.defineFlow(
  {
    name: 'earningsCallSummaryFlow',
    inputSchema: EarningsCallSummaryInputSchema,
    outputSchema: EarningsCallSummaryOutputSchema,
  },
  async (input) => summarizeEarningsCall(input)
);
