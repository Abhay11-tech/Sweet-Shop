import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Sweet, SweetCategory } from '@/types/database';
import { toast } from 'sonner';
import { mockSweets } from '@/data/mockData';

export function useSweets(filters?: {
  search?: string;
  category?: SweetCategory | '';
  minPrice?: number;
  maxPrice?: number;
}) {
  return useQuery({
    queryKey: ['sweets', filters],
    queryFn: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));

      let data = [...mockSweets];

      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        data = data.filter(sweet => sweet.name.toLowerCase().includes(searchLower));
      }

      if (filters?.category) {
        data = data.filter(sweet => sweet.category === filters.category);
      }

      if (filters?.minPrice !== undefined) {
        data = data.filter(sweet => sweet.price >= filters.minPrice!);
      }

      if (filters?.maxPrice !== undefined) {
        data = data.filter(sweet => sweet.price <= filters.maxPrice!);
      }

      // Sort by created_at descending (simulated)
      // Since mock dates are same, it won't matter much, but good to keep logic
      return data;
    },
  });
}

export function useSweet(id: string) {
  return useQuery({
    queryKey: ['sweet', id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const sweet = mockSweets.find(s => s.id === id);

      if (!sweet) throw new Error('Sweet not found');
      return sweet;
    },
    enabled: !!id,
  });
}

export function useCreateSweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sweet: Omit<Sweet, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('sweets')
        .insert(sweet)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet added successfully!');
    },
    onError: (error) => {
      toast.error('Failed to add sweet: ' + error.message);
    },
  });
}

export function useUpdateSweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Sweet> & { id: string }) => {
      const { data, error } = await supabase
        .from('sweets')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet updated successfully!');
    },
    onError: (error) => {
      toast.error('Failed to update sweet: ' + error.message);
    },
  });
}

export function useDeleteSweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('sweets')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet deleted successfully!');
    },
    onError: (error) => {
      toast.error('Failed to delete sweet: ' + error.message);
    },
  });
}

export function usePurchaseSweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sweetId, quantity, userId }: { sweetId: string; quantity: number; userId: string }) => {
      // First get the sweet to check availability and price
      const { data: sweet, error: fetchError } = await supabase
        .from('sweets')
        .select('*')
        .eq('id', sweetId)
        .single();

      if (fetchError) throw fetchError;
      if (!sweet) throw new Error('Sweet not found');
      if (sweet.quantity < quantity) throw new Error('Not enough stock available');

      // Update the quantity
      const { error: updateError } = await supabase
        .from('sweets')
        .update({ quantity: sweet.quantity - quantity })
        .eq('id', sweetId);

      if (updateError) throw updateError;

      // Create purchase record
      const { error: purchaseError } = await supabase
        .from('purchases')
        .insert({
          user_id: userId,
          sweet_id: sweetId,
          quantity,
          total_price: sweet.price * quantity,
        });

      if (purchaseError) throw purchaseError;

      return { sweet, quantity };
    },
    onSuccess: ({ sweet, quantity }) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success(`Purchased ${quantity}x ${sweet.name}!`);
    },
    onError: (error) => {
      toast.error('Failed to purchase: ' + error.message);
    },
  });
}

export function useRestockSweet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, amount }: { id: string; amount: number }) => {
      // First get current quantity
      const { data: sweet, error: fetchError } = await supabase
        .from('sweets')
        .select('quantity')
        .eq('id', id)
        .single();

      if (fetchError) throw fetchError;

      const { data, error } = await supabase
        .from('sweets')
        .update({ quantity: sweet.quantity + amount })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Stock updated successfully!');
    },
    onError: (error) => {
      toast.error('Failed to restock: ' + error.message);
    },
  });
}
