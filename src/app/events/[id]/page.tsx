
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import {
  initialEvents,
  guestsByEvent,
  messagesByEvent,
  tasksByEvent,
} from '@/lib/data';
import type { Event, Guest, Task, BudgetItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChatWindow } from '@/components/chat-window';
import { TaskList } from '@/components/task-list';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  MessageSquare,
  ClipboardCheck,
  Plus,
  PiggyBank,
  Trash2,
  Edit,
  Save,
  X,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { BudgetTracker } from '@/components/budget-tracker';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function EventPage() {
  const params = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null | undefined>(undefined);
  
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestEmail, setNewGuestEmail] = useState('');
  const [editingGuestId, setEditingGuestId] = useState<string | null>(null);
  const [editedGuestData, setEditedGuestData] = useState<{name: string; email: string} | null>(null);

  useEffect(() => {
    let storedEvents = localStorage.getItem('events');
    let allEvents: Event[] = [];
    
    if (!storedEvents) {
      allEvents = initialEvents.map(e => ({
        ...e,
        guests: guestsByEvent[e.id] || [],
        tasks: tasksByEvent[e.id] || [],
        budget: { total: 5000, items: [] }
      }));
      localStorage.setItem('events', JSON.stringify(allEvents));
    } else {
      allEvents = JSON.parse(storedEvents);
    }

    const currentEvent = allEvents.find((e) => e.id === params.id);
    
    if (currentEvent) {
      let eventToSet = { ...currentEvent };
      let needsMigration = false;

      // Handle migration for missing fields
      if (!eventToSet.guests) {
        eventToSet.guests = guestsByEvent[params.id] || [];
        needsMigration = true;
      }
      if (!eventToSet.tasks) {
        eventToSet.tasks = tasksByEvent[params.id] || [];
        needsMigration = true;
      }
      if (!eventToSet.budget) {
        eventToSet.budget = { total: 5000, items: [] };
        needsMigration = true;
      }

      if ((eventToSet as any).imageId && !eventToSet.imageUrl) {
        const placeholder = PlaceHolderImages.find(
          (p) => p.id === (eventToSet as any).imageId
        );
        eventToSet.imageUrl = placeholder?.imageUrl || '';
        delete (eventToSet as any).imageId;
        needsMigration = true;
      }

      // If we added default data (guests, tasks, budget), save it back to storage
      if (needsMigration) {
        const eventIndex = allEvents.findIndex(e => e.id === params.id);
        if (eventIndex !== -1) {
          allEvents[eventIndex] = eventToSet;
          localStorage.setItem('events', JSON.stringify(allEvents));
        }
      }

      setEvent(eventToSet);
    } else {
      setEvent(null);
    }
  }, [params.id]);

  const updateEventInStorage = (updates: Partial<Event>) => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents && event) {
      const allEvents: Event[] = JSON.parse(storedEvents);
      const eventIndex = allEvents.findIndex(e => e.id === event.id);
      if (eventIndex !== -1) {
        // ALWAYS merge with the current state 'event' to ensure we don't lose migrated data
        const updatedEvent = { ...event, ...updates };
        allEvents[eventIndex] = updatedEvent;
        localStorage.setItem('events', JSON.stringify(allEvents));
        setEvent(updatedEvent);
      }
    }
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGuestName.trim() && newGuestEmail.trim() && event) {
      const newGuest: Guest = {
        id: `g${new Date().getTime()}`,
        name: newGuestName.trim(),
        email: newGuestEmail.trim(),
        rsvp: 'Pending',
      };
      const updatedGuests = [newGuest, ...(event.guests || [])];
      updateEventInStorage({ guests: updatedGuests });
      setNewGuestName('');
      setNewGuestEmail('');
    }
  };

  const handleDeleteGuest = (guestId: string) => {
    if (event) {
      const updatedGuests = (event.guests || []).filter((guest) => guest.id !== guestId);
      updateEventInStorage({ guests: updatedGuests });
    }
  };
  
  const handleRsvpChange = (guestId: string, rsvp: Guest['rsvp']) => {
    if (event) {
      const updatedGuests = (event.guests || []).map(guest => guest.id === guestId ? { ...guest, rsvp } : guest);
      updateEventInStorage({ guests: updatedGuests });
    }
  };

  const handleEditClick = (guest: Guest) => {
    setEditingGuestId(guest.id);
    setEditedGuestData({ name: guest.name, email: guest.email });
  };

  const handleCancelEdit = () => {
    setEditingGuestId(null);
    setEditedGuestData(null);
  };

  const handleSaveEdit = (guestId: string) => {
    if (editedGuestData && editedGuestData.name.trim() && editedGuestData.email.trim() && event) {
      const updatedGuests = (event.guests || []).map(guest => 
        guest.id === guestId 
          ? { ...guest, name: editedGuestData.name.trim(), email: editedGuestData.email.trim() } 
          : guest
      );
      updateEventInStorage({ guests: updatedGuests });
      handleCancelEdit();
    }
  };

  const handleTasksChange = (updatedTasks: Task[]) => {
    updateEventInStorage({ tasks: updatedTasks });
  };

  const handleBudgetUpdate = (total: number, items: BudgetItem[]) => {
    updateEventInStorage({ budget: { total, items } });
  };

  if (event === undefined) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-40 mb-4" />
        <Skeleton className="h-96 w-full rounded-2xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="lg:col-span-2">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    notFound();
  }

  const messages = messagesByEvent[params.id] || [];
  const guests = event.guests || [];
  const tasks = event.tasks || [];
  const budget = event.budget || { total: 5000, items: [] };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Events
        </Link>
      </Button>

      <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-2xl">
        <Image
          src={event.imageUrl}
          alt={event.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white">
            {event.name}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex flex-col gap-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Event Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="flex items-center">
                <Calendar className="h-5 w-5 mr-3 text-primary" />
                <span>
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC',
                  })}
                </span>
              </p>
              <p className="flex items-center">
                <Clock className="h-5 w-5 mr-3 text-primary" />
                <span>{event.time}</span>
              </p>
              <p className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-primary" />
                <span>{event.location}</span>
              </p>
              <p className="pt-2 text-base text-muted-foreground">
                {event.description}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="guests" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-muted/50">
              <TabsTrigger value="guests">
                <Users className="mr-2 h-4 w-4" />
                Guests ({guests.length})
              </TabsTrigger>
              <TabsTrigger value="chat">
                <MessageSquare className="mr-2 h-4 w-4" />
                Party Chat
              </TabsTrigger>
              <TabsTrigger value="tasks">
                <ClipboardCheck className="mr-2 h-4 w-4" />
                Tasks ({tasks.length})
              </TabsTrigger>
              <TabsTrigger value="budget">
                <PiggyBank className="mr-2 h-4 w-4" />
                Budget
              </TabsTrigger>
            </TabsList>

            <TabsContent value="guests">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Guest List</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>RSVP</TableHead>
                        <TableHead className="w-[100px] text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {guests.map((guest) => {
                        const isEditing = guest.id === editingGuestId;
                        return (
                        <TableRow key={guest.id}>
                          <TableCell className="font-medium">
                            {isEditing && editedGuestData ? (
                                <Input 
                                    value={editedGuestData.name}
                                    onChange={(e) => editedGuestData && setEditedGuestData({ ...editedGuestData, name: e.target.value })}
                                    placeholder="Guest Name"
                                />
                            ) : (
                                guest.name
                            )}
                          </TableCell>
                          <TableCell>
                            {isEditing && editedGuestData ? (
                                <Input 
                                    type="email"
                                    value={editedGuestData.email}
                                    onChange={(e) => editedGuestData && setEditedGuestData({ ...editedGuestData, email: e.target.value })}
                                    placeholder="Guest Email"
                                />
                            ) : (
                                guest.email
                            )}
                          </TableCell>
                          <TableCell>
                            <Select
                              value={guest.rsvp}
                              onValueChange={(value) => handleRsvpChange(guest.id, value as Guest['rsvp'])}
                            >
                              <SelectTrigger className={cn(
                                'w-[110px] h-auto items-center rounded-full border-0 px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-0 focus:ring-offset-0',
                                {
                                  'bg-primary text-primary-foreground hover:bg-primary/80': guest.rsvp === 'Attending',
                                  'bg-destructive text-destructive-foreground hover:bg-destructive/80': guest.rsvp === 'Declined',
                                  'bg-secondary text-secondary-foreground hover:bg-secondary/80': guest.rsvp === 'Pending',
                                }
                              )}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Attending">Attending</SelectItem>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Declined">Declined</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-right">
                            {isEditing ? (
                                <div className="flex justify-end gap-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleSaveEdit(guest.id)}>
                                        <Save className="h-4 w-4 text-primary" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCancelEdit}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex justify-end gap-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditClick(guest)}>
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="h-8 w-8"
                                        >
                                          <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>
                                            Are you sure?
                                          </AlertDialogTitle>
                                          <AlertDialogDescription>
                                            This will remove {guest.name} from the guest
                                            list. This action cannot be undone.
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                                          <AlertDialogAction
                                            onClick={() => handleDeleteGuest(guest.id)}
                                          >
                                            Delete
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                          </TableCell>
                        </TableRow>
                      )})}
                    </TableBody>
                  </Table>
                  <Separator className="my-6" />
                  <div>
                    <h3 className="text-lg font-medium mb-4">Add a Guest</h3>
                    <form onSubmit={handleAddGuest} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            value={newGuestName}
                            onChange={(e) => setNewGuestName(e.target.value)}
                            placeholder="Guest Name"
                        />
                        <Input
                            type="email"
                            value={newGuestEmail}
                            onChange={(e) => setNewGuestEmail(e.target.value)}
                            placeholder="Guest Email"
                        />
                      </div>
                      <Button type="submit" className="w-full sm:w-auto" disabled={!newGuestName.trim() || !newGuestEmail.trim()}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Guest
                      </Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chat">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Party Chat</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChatWindow initialMessages={messages} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Task List</CardTitle>
                </CardHeader>
                <CardContent>
                  <TaskList initialTasks={tasks} onTasksChange={handleTasksChange} />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="budget">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Budget Tracker</CardTitle>
                </CardHeader>
                <CardContent>
                  <BudgetTracker 
                    initialTotalBudget={budget.total} 
                    initialItems={budget.items} 
                    onUpdate={handleBudgetUpdate} 
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
