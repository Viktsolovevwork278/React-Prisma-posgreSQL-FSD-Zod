import type { StayWithRelations } from "@/entities/hotel/model/types";

export type InvoiceSheetWidgetProps = {
  stay: StayWithRelations;
  invoice: {
    days: number;
    pricePerNight: number;
    total: number;
  };
};
