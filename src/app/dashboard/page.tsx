"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motorcycles, Motorcycle } from "@/app/lib/placeholder-data";
import AppLayout from "@/components/layouts/app-layout";
import { DollarSign, Search } from "lucide-react";

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredMotorcycles = motorcycles.filter((motorcycle) => {
    const matchesSearch = motorcycle.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesType =
      typeFilter === "all" || motorcycle.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <AppLayout>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">
              Available Motorcycles
            </h1>
            <p className="text-muted-foreground">
              Browse our collection and find your perfect ride.
            </p>
          </div>
          <div className="flex w-full md:w-auto items-center gap-2">
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search motorcycles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                />
            </div>
            <Select onValueChange={setTypeFilter} defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Scooter">Scooter</SelectItem>
                <SelectItem value="Sport">Sport</SelectItem>
                <SelectItem value="Cruiser">Cruiser</SelectItem>
                <SelectItem value="Adventure">Adventure</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredMotorcycles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {filteredMotorcycles.map((motorcycle) => (
              <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold">No Motorcycles Found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function MotorcycleCard({ motorcycle }: { motorcycle: Motorcycle }) {
  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 rounded-lg flex flex-col">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={motorcycle.image.imageUrl}
            alt={motorcycle.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={motorcycle.image.imageHint}
          />
           <Badge variant={motorcycle.status === 'Available' ? 'default' : 'secondary'} className="absolute top-3 right-3 !bg-opacity-80 backdrop-blur-sm !border-none">
            {motorcycle.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2">{motorcycle.type}</Badge>
        <CardTitle className="text-lg font-bold font-headline mb-2">{motorcycle.name}</CardTitle>
        <div className="flex items-center text-lg font-semibold text-primary">
            <DollarSign className="h-5 w-5 mr-1" />
            {motorcycle.pricePerDay}
            <span className="text-sm font-normal text-muted-foreground ml-1">/ day</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50">
        <Button asChild className="w-full font-semibold">
          <Link href={`/motorcycle/${motorcycle.id}`}>View Details & Rent</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
