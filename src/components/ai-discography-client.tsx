'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { getAiAnswer } from '@/app/ai-discography/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Loader2, CircleAlert } from 'lucide-react';
import { useEffect, useRef } from 'react';

const initialState: { answer?: string; error?: string; fieldErrors?: any } = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? 'Thinking...' : 'Ask the AI'}
    </Button>
  );
}

export function AiDiscographyClient() {
  const [state, formAction] = useFormState(getAiAnswer, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.answer) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Ask a Question</CardTitle>
          <CardDescription>Get information about albums, tracks, lyrics, and more.</CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-4">
            <Textarea
              name="query"
              placeholder="e.g., What inspired the lyrics for 'Enter Sandman'?"
              required
              className="min-h-[100px] bg-background"
              aria-invalid={!!state.fieldErrors?.query}
              aria-describedby="query-error"
            />
            {state.fieldErrors?.query && <p id="query-error" className="text-sm text-destructive">{state.fieldErrors.query[0]}</p>}
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      {state.answer && (
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Bot className="text-primary" />
              AI Response
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80 whitespace-pre-wrap">{state.answer}</p>
          </CardContent>
        </Card>
      )}

      {state.error && (
         <Card className="border-destructive bg-destructive/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-destructive">
              <CircleAlert />
              Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-destructive/90">{state.error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
