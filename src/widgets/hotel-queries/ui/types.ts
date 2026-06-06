import type {
  CleaningLookup,
  StayWithRelations,
} from "@/entities/hotel/model/types";

export type HotelQueriesWidgetProps = {
  roomFilter?: string;
  cityFilter?: string;
  stayId?: string;
  weekday?: string;
  activeStays: StayWithRelations[];
  searchByRoom: StayWithRelations[];
  searchByCity: StayWithRelations[];
  cleaningLookup: CleaningLookup | null;
};
