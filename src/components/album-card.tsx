import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Album } from '@/lib/types';
import { getImageById } from '@/lib/image-helper';
import { Music, Clock } from 'lucide-react';

interface AlbumCardProps {
  album: Album;
}

export function AlbumCard({ album }: AlbumCardProps) {
  const image = getImageById(album.image.id);

  return (
    <Card className="overflow-hidden bg-card/50 border-border/50">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <div className="relative h-64 w-full object-cover md:w-64">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 256px"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </div>
        <div className="p-6 flex flex-col justify-center flex-grow">
          <div className="uppercase tracking-wide text-sm text-primary font-semibold">
            {album.releaseYear}
          </div>
          <h2 className="mt-1 block text-2xl leading-tight font-headline font-bold text-foreground">
            {album.title}
          </h2>
          <div className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="hover:no-underline font-semibold">
                  View Tracklist
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="divide-y divide-border">
                    {album.tracks.map((track) => (
                      <li key={track.number} className="flex items-center justify-between py-3">
                        <div className="flex items-center">
                          <Music className="h-4 w-4 text-muted-foreground mr-3" />
                          <span className="text-sm text-foreground/80">{track.number}. {track.title}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                           <Clock className="h-4 w-4 mr-1.5" />
                           {track.duration}
                        </div>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </Card>
  );
}
