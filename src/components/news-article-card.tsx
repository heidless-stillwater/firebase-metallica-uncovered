import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { NewsArticle } from '@/lib/types';
import { getImageById } from '@/lib/image-helper';
import { ArrowRight } from 'lucide-react';

interface NewsArticleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  article: NewsArticle;
}

export function NewsArticleCard({ article, ...props }: NewsArticleCardProps) {
  const image = getImageById(article.image.id);

  return (
    <Card className="flex flex-col overflow-hidden bg-card hover:bg-card/90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg animate-fade-in-up" {...props}>
      {image && (
        <div className="relative aspect-video">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl leading-tight">{article.title}</CardTitle>
        <CardDescription>{article.date}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{article.excerpt}</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" className="text-primary hover:text-primary">
          Read More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
