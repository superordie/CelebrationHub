'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2, Save } from 'lucide-react';

interface BudgetItem {
  id: string;
  name: string;
  amount: number;
}

const initialItems: BudgetItem[] = [
  { id: '1', name: 'Venue', amount: 1500 },
  { id: '2', name: 'Catering', amount: 1200 },
  { id: '3', name: 'Decorations', amount: 300 },
];

export function BudgetTracker() {
  const [items, setItems] = useState<BudgetItem[]>(initialItems);
  const [totalBudget, setTotalBudget] = useState(5000);
  const [newItemName, setNewItemName] = useState('');
  const [newItemAmount, setNewItemAmount] = useState('');
  
  const [editableBudget, setEditableBudget] = useState(totalBudget.toString());

  useEffect(() => {
    setEditableBudget(totalBudget.toString());
  }, [totalBudget]);


  const totalSpent = items.reduce((sum, item) => sum + item.amount, 0);
  const budgetProgress = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  const remainingBudget = totalBudget - totalSpent;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName.trim() && newItemAmount) {
      const newItem: BudgetItem = {
        id: `b${new Date().getTime()}`,
        name: newItemName.trim(),
        amount: parseFloat(newItemAmount),
      };
      setItems([...items, newItem]);
      setNewItemName('');
      setNewItemAmount('');
    }
  };

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };
  
  const handleUpdateBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const newBudgetValue = parseFloat(editableBudget);
    if (!isNaN(newBudgetValue) && newBudgetValue >= 0) {
      setTotalBudget(newBudgetValue);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Budget</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${totalBudget.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Spent</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${totalSpent.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Remaining</CardDescription>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${remainingBudget < 0 ? 'text-destructive' : ''}`}>
              ${remainingBudget.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <div>
        <Label htmlFor="budget-progress">Budget Usage</Label>
        <Progress id="budget-progress" value={budgetProgress} className="w-full mt-2" />
        <p className="text-sm text-muted-foreground mt-1">{budgetProgress.toFixed(0)}% used</p>
      </div>

      <Separator />
      
      <div>
        <h3 className="text-lg font-medium mb-4">Edit Budget</h3>
        <form onSubmit={handleUpdateBudget} className="flex items-center gap-2">
            <Input
                type="number"
                value={editableBudget}
                onChange={(e) => setEditableBudget(e.target.value)}
                placeholder="Total Budget Amount"
                min="0"
            />
            <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Update Budget
            </Button>
        </form>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-medium mb-4">Expenses</h3>
        <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-[50px] text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map(item => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-right">${item.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDeleteItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      </div>
      
      <Separator />

      <div>
        <h3 className="text-lg font-medium mb-4">Add an Expense</h3>
        <form onSubmit={handleAddItem} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Expense Name"
                />
                <Input
                    type="number"
                    value={newItemAmount}
                    onChange={(e) => setNewItemAmount(e.target.value)}
                    placeholder="Amount"
                    min="0"
                />
            </div>
            <Button type="submit" className="w-full sm:w-auto" disabled={!newItemName.trim() || !newItemAmount}>
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
            </Button>
        </form>
      </div>
    </div>
  );
}
