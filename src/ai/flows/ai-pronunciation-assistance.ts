'use server';
/**
 * @fileOverview AI pronunciation assistance flow to help parents with English pronunciation.
 *
 * - aiPronunciationAssistance - A function that provides pronunciation assistance for English phrases.
 * - AIPronunciationAssistanceInput - The input type for the aiPronunciationAssistance function.
 * - AIPronunciationAssistanceOutput - The return type for the aiPronunciationAssunciation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const AIPronunciationAssistanceInputSchema = z.object({
  englishPhrase: z.string().describe('The English phrase to provide pronunciation assistance for.'),
});
export type AIPronunciationAssistanceInput = z.infer<typeof AIPronunciationAssistanceInputSchema>;

const AIPronunciationAssistanceOutputSchema = z.object({
  audioUri: z.string().describe('Audio URI containing the AI pronunciation of the phrase.'),
});
export type AIPronunciationAssistanceOutput = z.infer<typeof AIPronunciationAssistanceOutputSchema>;

export async function aiPronunciationAssistance(input: AIPronunciationAssistanceInput): Promise<AIPronunciationAssistanceOutput> {
  return aiPronunciationAssistanceFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const aiPronunciationAssistanceFlow = ai.defineFlow(
  {
    name: 'aiPronunciationAssistanceFlow',
    inputSchema: AIPronunciationAssistanceInputSchema,
    outputSchema: AIPronunciationAssistanceOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: input.englishPhrase,
    });

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    return {
      audioUri: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);
