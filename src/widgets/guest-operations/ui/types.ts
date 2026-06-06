import type { RoomStatus, StayWithRelations } from "@/entities/hotel/model/types";

export type GuestOperationsWidgetProps = {
  roomStatuses: RoomStatus[];
  activeStays: StayWithRelations[];
  today: string;
};
