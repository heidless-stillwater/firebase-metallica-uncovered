import { AiDiscographyClient } from '@/components/ai-discography-client';

export default function AiDiscographyPage() {
  return (
    <div className="space-y-12 max-w-3xl mx-auto">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          Discography AI
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Have a question about a Metallica album or track? Ask our AI expert for an answer.
        </p>
      </header>
      
      <AiDiscographyClient />
    </div>
  );
}
