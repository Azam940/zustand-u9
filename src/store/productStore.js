import axios from 'axios';
import { create } from 'zustand';
import { toast } from 'sonner';

const API_URL = 'https://api.escuelajs.co/api/v1';

const api = axios.create({
  baseURL: API_URL,
});

export const useProductsStore = create((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/products');
      set({ products: response.data, loading: false });
    } catch (error) {
      const errorMsg = 'Mahsulotlarni yuklab bo‘lmadi';
      set({ error: errorMsg, loading: false });
      toast.error(errorMsg);
    }
  },

  updateProduct: async (id, updatedData) => {
    set({ loading: true, error: null });
    try {
      const response = await api.put(`/products/${id}`, {
        title: updatedData.title,
        price: updatedData.price,
        description: updatedData.description,
        categoryId: updatedData.categoryId || 1,
        images:
          updatedData.images && updatedData.images.length > 0
            ? updatedData.images
            : ['https://placehold.co/600x400'],
      });

      set((state) => ({
        products: state.products.map((p) =>
          p.id === id ? response.data : p
        ),
        loading: false,
      }));

      toast.success('Mahsulot muvaffaqiyatli yangilandi!');
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Mahsulotni yangilashda xatolik yuz berdi');
      set({ loading: false });
    }
  },

  deleteProduct: async (id) => {
    try {
      await api.delete(`/products/${id}`);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
      toast.success('Mahsulot muvaffaqiyatli o‘chirildi!');
    } catch (error) {
      toast.error('Mahsulotni o‘chirishda xatolik yuz berdi');
    }
  },
}));
