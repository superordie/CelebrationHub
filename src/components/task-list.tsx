'use client';

import { useState } from 'react';
import type { Task } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2 } from 'lucide-react';
import { Separator } from './ui/separator';

interface TaskListProps {
  initialTasks: Task[];
}

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      const task: Task = {
        id: `t${tasks.length + 10}`,
        text: newTask.trim(),
        completed: false,
      };
      setTasks([task, ...tasks]);
      setNewTask('');
    }
  };
  
  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="space-y-4">
      <form onSubmit={handleAddTask} className="flex gap-2">
        <Input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          autoComplete="off"
        />
        <Button type="submit" size="icon" disabled={!newTask.trim()}>
          <Plus className="h-4 w-4" />
          <span className="sr-only">Add Task</span>
        </Button>
      </form>
      
      <div className="text-sm text-muted-foreground">
        {completedCount} of {totalCount} tasks completed
      </div>

      <Separator />

      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center group">
            <Checkbox
              id={task.id}
              checked={task.completed}
              onCheckedChange={() => toggleTask(task.id)}
              className="h-5 w-5 mr-3"
            />
            <Label
              htmlFor={task.id}
              className={`flex-1 text-base ${task.completed ? 'line-through text-muted-foreground' : ''}`}
            >
              {task.text}
            </Label>
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => deleteTask(task.id)}>
              <Trash2 className="h-4 w-4 text-destructive" />
              <span className="sr-only">Delete task</span>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
