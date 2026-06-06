import { notFound } from "next/navigation";

import { calculateInvoice, getClosedStayById } from "@/entities/hotel/model/invoice";
import { requireAuth } from "@/shared/lib/auth/session";
import { InvoiceSheetWidget } from "@/widgets/invoice-sheet/ui/invoice-sheet";

export const dynamic = "force-dynamic";

type Params = Promise<{
  stayId: string;
}>;

export default async function InvoicePage(props: { params: Params }) {
  await requireAuth();
  const params = await props.params;
  const stayId = Number(params.stayId);

  if (!Number.isInteger(stayId) || stayId <= 0) {
    notFound();
  }

  const stay = await getClosedStayById(stayId);

  if (!stay) {
    notFound();
  }

  const invoice = calculateInvoice(stay);

  if (!invoice) {
    notFound();
  }

  return <InvoiceSheetWidget stay={stay} invoice={invoice} />;
}
