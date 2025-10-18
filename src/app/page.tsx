import { NewsArticleCard } from '@/components/news-article-card';
import { news } from '@/lib/data';

export default function Home() {
  return (
    <div className="space-y-12">
      <header className="text-center space-y-2 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter text-foreground">
          Latest News
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          The latest updates, tour announcements, and behind-the-scenes stories from the world of Metallica.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map((article, index) => (
          <NewsArticleCard
            key={article.id}
            article={article}
            style={{ animationDelay: `${index * 100}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
