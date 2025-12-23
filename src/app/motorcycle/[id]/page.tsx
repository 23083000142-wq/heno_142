import { notFound } from "next/navigation";
import { getMotorcycleById } from "@/app/lib/placeholder-data";
import AppLayout from "@/components/layouts/app-layout";
import { MotorcycleBookingClient } from "./booking-client";

export default async function MotorcycleDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const motorcycle = getMotorcycleById(params.id);

  if (!motorcycle) {
    notFound();
  }

  return (
    <AppLayout>
      <MotorcycleBookingClient motorcycle={motorcycle} />
    </AppLayout>
  );
}
