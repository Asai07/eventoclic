export interface Guest {
  id: string;
  name: string;
  email?: string;
  status: "pending" | "confirmed" | "declined";
  table?: string;
  vip?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  guests: Guest[];
}
