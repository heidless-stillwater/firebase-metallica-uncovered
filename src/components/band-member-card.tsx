import Image from 'next/image';
import { Card } from '@/components/ui/card';
import type { BandMember } from '@/lib/types';
import { getImageById } from '@/lib/image-helper';

interface BandMemberCardProps {
  member: BandMember;
}

export function BandMemberCard({ member }: BandMemberCardProps) {
  const image = getImageById(member.image.id);

  return (
    <Card className="overflow-hidden bg-card/50 border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
      <div className="sm:flex">
        <div className="sm:flex-shrink-0">
          <div className="relative h-80 w-full object-cover sm:w-48">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, 192px"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </div>
        <div className="p-6 flex flex-col justify-center">
          <h2 className="text-2xl font-headline font-bold text-foreground">
            {member.name}
          </h2>
          <p className="mt-1 text-primary font-semibold tracking-wide uppercase text-sm">
            {member.role}
          </p>
          <p className="mt-4 text-muted-foreground">
            {member.bio}
          </p>
        </div>
      </div>
    </Card>
  );
}
