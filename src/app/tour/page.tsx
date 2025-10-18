import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { tourDates } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Ticket } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function TourPage() {
  return (
    <div className="space-y-12">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          M72 World Tour
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Catch Metallica live. Find dates, venues, and ticket information below.
        </p>
      </header>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Date</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Venue</TableHead>
                  <TableHead className="text-right">Tickets</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tourDates.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-foreground/90">{item.date}</TableCell>
                    <TableCell className="text-muted-foreground">{item.city}, {item.country}</TableCell>
                    <TableCell className="text-muted-foreground">{item.venue}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="default" size="sm" asChild>
                        <a href="#" target="_blank" rel="noopener noreferrer">
                          <Ticket className="mr-2 h-4 w-4" />
                          Tickets
                        </a>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
