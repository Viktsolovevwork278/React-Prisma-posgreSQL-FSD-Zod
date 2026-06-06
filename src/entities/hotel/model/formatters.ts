import { format } from "date-fns";

export function normalizeDate(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatDateLabel(date: Date) {
  return format(normalizeDate(date), "dd.MM.yyyy");
}

export function dateToInputValue(date: Date) {
  return format(normalizeDate(date), "yyyy-MM-dd");
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPersonName(person: {
  lastName: string;
  firstName: string;
  middleName: string | null;
}) {
  return [person.lastName, person.firstName, person.middleName]
    .filter(Boolean)
    .join(" ");
}
