'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Headphones, Loader2, Volume2, AlertTriangle, Sparkles } from 'lucide-react';
import { aiPronunciationAssistance } from '@/ai/flows/ai-pronunciation-assistance';

const formSchema = z.object({
  phrase: z.string().min(1, 'Por favor, insira uma frase em inglês.'),
});

export function PronunciationToolClient() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phrase: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAudioUrl(null);
    try {
      const result = await aiPronunciationAssistance({ englishPhrase: values.phrase });
      if (result.audioUri) {
        setAudioUrl(result.audioUri);
      } else {
        throw new Error('Could not generate audio.');
      }
    } catch (e) {
      setError('Ocorreu um erro ao gerar o áudio. Tente novamente.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Headphones className="h-6 w-6" />
              <span>Ouvir a Pronúncia</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="phrase"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Frase em Inglês</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., 'Good morning, sweetie!'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {audioUrl && (
              <Alert>
                <Volume2 className="h-4 w-4" />
                <AlertTitle>Áudio Gerado</AlertTitle>
                <AlertDescription>
                    <audio controls className="w-full mt-2" src={audioUrl}>
                        Seu navegador não suporta o elemento de áudio.
                    </audio>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full" variant="accent">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Gerar Áudio
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
