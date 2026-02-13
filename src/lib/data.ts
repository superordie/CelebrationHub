import type { Event, Guest, Message, Task } from '@/lib/types';

export const initialEvents: Event[] = [
  {
    id: '1',
    name: "Sarah's 30th Birthday Bash",
    date: '2024-08-15',
    time: '19:00',
    location: 'The Grand Ballroom, 123 Festive Ave',
    description: "Join us to celebrate Sarah turning 30! Get ready for a night of music, dancing, and great company. It's going to be a night to remember!",
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxiaXJ0aGRheSUyMHBhcnR5fGVufDB8fHx8MTc3MDkxNTA4NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    name: 'Annual Summer BBQ',
    date: '2024-07-20',
    time: '14:00',
    location: 'Central Park, Great Lawn',
    description: "Our yearly summer get-together. Bring your family and friends for some fun in the sun, with grilling, games, and good vibes.",
    imageUrl: 'https://images.unsplash.com/photo-1690245920097-40f9ee7c558a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzdW1tZXIlMjBiYXJiZWN1ZXxlbnwwfHx8fDE3NzA5MzY1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    name: 'Project Phoenix Launch Party',
    date: '2024-09-05',
    time: '18:00',
    location: 'Innovatech HQ Rooftop',
    description: "Celebrating the successful launch of Project Phoenix. An evening of cocktails, networking, and acknowledging the team's hard work.",
    imageUrl: 'https://images.unsplash.com/photo-1560439514-4e9645039924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxjb3Jwb3JhdGUlMjBldmVudHxlbnwwfHx8fDE3NzA4OTIxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export const guestsByEvent: Record<string, Guest[]> = {
  '1': [
    { id: 'g1', name: 'Alex Johnson', email: 'alex@example.com', rsvp: 'Attending' },
    { id: 'g2', name: 'Ben Carter', email: 'ben@example.com', rsvp: 'Attending' },
    { id: 'g3', name: 'Chloe Davis', email: 'chloe@example.com', rsvp: 'Declined' },
    { id: 'g4', name: 'David Evans', email: 'david@example.com', rsvp: 'Pending' },
  ],
  '2': [
    { id: 'g5', name: 'Emily White', email: 'emily@example.com', rsvp: 'Attending' },
    { id: 'g6', name: 'Frank Green', email: 'frank@example.com', rsvp: 'Pending' },
  ],
  '3': [
    { id: 'g7', name: 'Grace Hall', email: 'grace@example.com', rsvp: 'Attending' },
  ],
};

export const messagesByEvent: Record<string, Message[]> = {
  '1': [
    { id: 'm1', author: 'Alex Johnson', text: "So excited for this! Can't wait to celebrate with everyone.", timestamp: '10:30 AM', avatarId: 'avatar-1' },
    { id: 'm2', author: 'You', text: "Me too! It's going to be amazing. Let me know if you need help with anything.", timestamp: '10:32 AM', avatarId: 'avatar-2' },
    { id: 'm3', author: 'Ben Carter', text: "Is there a dress code?", timestamp: '11:00 AM', avatarId: 'avatar-3' },
    { id: 'm4', author: 'You', text: "Smart casual! Think cocktail party vibes.", timestamp: '11:05 AM', avatarId: 'avatar-2' },
  ],
  '2': [],
  '3': [],
};

export const tasksByEvent: Record<string, Task[]> = {
  '1': [
    { id: 't1', text: 'Book the DJ', completed: true },
    { id: 't2', text: 'Finalize catering menu', completed: true },
    { id: 't3', text: 'Send out invitations', completed: true },
    { id: 't4', text: 'Buy birthday cake', completed: false },
    { id: 't5', text: 'Arrange for decorations and balloons', completed: false },
  ],
  '2': [
    { id: 't6', text: 'Reserve park space', completed: true },
    { id: 't7', text: 'Plan potluck assignments', completed: false },
  ],
  '3': [],
};
