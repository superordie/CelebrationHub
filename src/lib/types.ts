export interface BudgetItem {
  id: string;
  name: string;
  amount: number;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  guests?: Guest[];
  tasks?: Task[];
  budget?: {
    total: number;
    items: BudgetItem[];
  };
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  rsvp: 'Attending' | 'Declined' | 'Pending';
}

export interface Message {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  avatarId: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}
