import { notFound } from "next/navigation";
import { BillReview } from "@/components/BillReview";
import { bills } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => bills.map((b) => ({ id: b.id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bill = bills.find((b) => b.id === id);
  return { title: bill ? `${bill.id}, ${bill.supplier}` : "Bill not found" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bill = bills.find((b) => b.id === id);
  if (!bill) notFound();
  return <BillReview bill={bill} />;
}
