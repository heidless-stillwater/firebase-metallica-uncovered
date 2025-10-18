import { AlbumCard } from '@/components/album-card';
import { albums } from '@/lib/data';

export default function DiscographyPage() {
  return (
    <div className="space-y-12">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          Discography
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Explore the iconic albums that have defined Metallica's legendary career.
        </p>
      </header>

      <div className="space-y-12">
        {albums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </div>
  );
}
