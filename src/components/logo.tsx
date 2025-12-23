import { Bike } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn("flex items-center gap-2 text-foreground", className)}>
      <Bike className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline tracking-tight">
        RideEase Rental
      </span>
    </Link>
  );
}
