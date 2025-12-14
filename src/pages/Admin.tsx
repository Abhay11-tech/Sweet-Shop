import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useSweets, useCreateSweet, useUpdateSweet, useDeleteSweet, useRestockSweet } from '@/hooks/useSweets';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sweet, SweetCategory } from '@/types/database';
import { Plus, Pencil, Trash2, Package, ShieldCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const categories: { value: SweetCategory; label: string }[] = [
  { value: 'chocolate', label: '🍫 Chocolate' },
  { value: 'candy', label: '🍬 Candy' },
  { value: 'gummy', label: '🐻 Gummy' },
  { value: 'lollipop', label: '🍭 Lollipop' },
  { value: 'pastry', label: '🧁 Pastry' },
  { value: 'other', label: '🍪 Other' },
];

interface SweetFormData {
  name: string;
  description: string;
  category: SweetCategory;
  price: string;
  quantity: string;
  image_url: string;
}

const initialFormData: SweetFormData = {
  name: '',
  description: '',
  category: 'other',
  price: '',
  quantity: '0',
  image_url: '',
};

export default function Admin() {
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const { data: sweets = [], isLoading } = useSweets();
  const createSweet = useCreateSweet();
  const updateSweet = useUpdateSweet();
  const deleteSweet = useDeleteSweet();
  const restockSweet = useRestockSweet();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isRestockDialogOpen, setIsRestockDialogOpen] = useState(false);
  const [formData, setFormData] = useState<SweetFormData>(initialFormData);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [restockAmount, setRestockAmount] = useState('');

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleAddSweet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    await createSweet.mutateAsync({
      name: formData.name,
      description: formData.description || null,
      category: formData.category,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity) || 0,
      image_url: formData.image_url || null,
    });

    setFormData(initialFormData);
    setIsAddDialogOpen(false);
  };

  const handleEditSweet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSweet || !formData.name || !formData.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    await updateSweet.mutateAsync({
      id: editingSweet.id,
      name: formData.name,
      description: formData.description || null,
      category: formData.category,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity) || 0,
      image_url: formData.image_url || null,
    });

    setFormData(initialFormData);
    setEditingSweet(null);
    setIsEditDialogOpen(false);
  };

  const handleRestock = async () => {
    if (!editingSweet || !restockAmount) return;
    
    await restockSweet.mutateAsync({
      id: editingSweet.id,
      amount: parseInt(restockAmount),
    });

    setRestockAmount('');
    setEditingSweet(null);
    setIsRestockDialogOpen(false);
  };

  const openEditDialog = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      description: sweet.description || '',
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
      image_url: sweet.image_url || '',
    });
    setIsEditDialogOpen(true);
  };

  const openRestockDialog = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setRestockAmount('');
    setIsRestockDialogOpen(true);
  };

  const SweetForm = ({ onSubmit, isEdit = false }: { onSubmit: (e: React.FormEvent) => void; isEdit?: boolean }) => (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Chocolate Bar"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="A delicious treat..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            value={formData.category}
            onValueChange={(v) => setFormData({ ...formData, category: v as SweetCategory })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Price ($) *</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="4.99"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="quantity">Initial Stock</Label>
          <Input
            id="quantity"
            type="number"
            min="0"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image_url">Image URL</Label>
          <Input
            id="image_url"
            type="url"
            value={formData.image_url}
            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            placeholder="https://..."
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={createSweet.isPending || updateSweet.isPending}
      >
        {(createSweet.isPending || updateSweet.isPending) && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        {isEdit ? 'Update Sweet' : 'Add Sweet'}
      </Button>
    </form>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-primary" />
              Admin Panel
            </h1>
            <p className="mt-2 text-muted-foreground">
              Manage your sweet shop inventory
            </p>
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Sweet
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Sweet</DialogTitle>
                <DialogDescription>
                  Add a new sweet to your inventory
                </DialogDescription>
              </DialogHeader>
              <SweetForm onSubmit={handleAddSweet} />
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Inventory ({sweets.length} items)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : sweets.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No sweets in inventory. Add your first sweet!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sweets.map((sweet) => (
                      <TableRow key={sweet.id}>
                        <TableCell className="font-medium">{sweet.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{sweet.category}</Badge>
                        </TableCell>
                        <TableCell>${Number(sweet.price).toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant={sweet.quantity === 0 ? 'destructive' : sweet.quantity <= 5 ? 'secondary' : 'default'}>
                            {sweet.quantity}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openRestockDialog(sweet)}
                            >
                              <Package className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openEditDialog(sweet)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this sweet?')) {
                                  deleteSweet.mutate(sweet.id);
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Sweet</DialogTitle>
            <DialogDescription>
              Update sweet details
            </DialogDescription>
          </DialogHeader>
          <SweetForm onSubmit={handleEditSweet} isEdit />
        </DialogContent>
      </Dialog>

      {/* Restock Dialog */}
      <Dialog open={isRestockDialogOpen} onOpenChange={setIsRestockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restock {editingSweet?.name}</DialogTitle>
            <DialogDescription>
              Current stock: {editingSweet?.quantity}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="restock">Amount to add</Label>
              <Input
                id="restock"
                type="number"
                min="1"
                value={restockAmount}
                onChange={(e) => setRestockAmount(e.target.value)}
                placeholder="10"
              />
            </div>
            <Button
              onClick={handleRestock}
              className="w-full"
              disabled={!restockAmount || restockSweet.isPending}
            >
              {restockSweet.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Stock
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
