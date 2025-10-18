import { BandMemberCard } from '@/components/band-member-card';
import { bandMembers } from '@/lib/data';

export default function BandPage() {
  return (
    <div className="space-y-12">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          The Band
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          The four horsemen behind the music. Learn more about their stories.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {bandMembers.map((member) => (
          <BandMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
