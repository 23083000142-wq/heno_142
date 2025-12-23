import AppLayout from "@/components/layouts/app-layout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { rentalHistory, Rental } from "@/app/lib/placeholder-data";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function HistoryPage() {
  return (
    <AppLayout>
      <Card>
        <CardHeader>
          <CardTitle>Rental History</CardTitle>
          <CardDescription>
            A record of all your motorcycle rentals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">Motorcycle</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead className="text-right">Total Cost</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentalHistory.map((rental) => (
                <HistoryRow key={rental.id} rental={rental} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

function HistoryRow({ rental }: { rental: Rental }) {
    const getStatusBadgeVariant = (status: Rental['status']) => {
        switch(status) {
            case 'Completed': return 'default';
            case 'Rented': return 'secondary';
            case 'Cancelled': return 'destructive';
            default: return 'outline';
        }
    }

  return (
    <TableRow>
      <TableCell className="hidden sm:table-cell">
        <div className="flex items-center gap-4">
            <Image
                src={rental.motorcycleImage.imageUrl}
                alt={rental.motorcycleName}
                width={80}
                height={60}
                className="rounded-md object-cover"
                data-ai-hint={rental.motorcycleImage.imageHint}
            />
            <span className="font-medium">{rental.motorcycleName}</span>
        </div>
      </TableCell>
      <TableCell>
        <div className="font-medium">{rental.startDate}</div>
        <div className="text-sm text-muted-foreground">{rental.endDate}</div>
      </TableCell>
      <TableCell className="text-right font-mono">${rental.totalCost.toFixed(2)}</TableCell>
      <TableCell className="text-center">
        <Badge variant={getStatusBadgeVariant(rental.status)} className="capitalize">{rental.status}</Badge>
      </TableCell>
    </TableRow>
  );
}
