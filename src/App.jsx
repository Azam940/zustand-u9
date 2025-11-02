import React from 'react'
import { useProductsStore } from './store/productStore'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { DialogDescription } from '@radix-ui/react-dialog';

function App() {
  const { products, loading, fetchProducts, deleteProduct, updateProduct } = useProductsStore()
  const [editingProduct, setEditingProduct] = React.useState({
    title: '',
    price: 0,
    description: ''
  })

  React.useEffect(() => {
    fetchProducts()
  }, [])

  const handleUpdateProduct = (id) => {
    updateProduct(id, editingProduct)
  }

  return (
    <div className='px-4'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Rasm</TableHead>
            <TableHead>Nomi</TableHead>
            <TableHead>Narxi</TableHead>
            <TableHead>Tavsifi</TableHead>
            <TableHead className='text-right'>Amallar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                <img className="w-16 h-16 object-cover rounded" src={p.images[0]} alt={p.title} />
              </TableCell>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.price}$</TableCell>
              <TableCell>{p.category.name}</TableCell>
              <TableCell className="text-right space-x-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant='outline'>Tahrirlash</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Mahsulotni tahrirlash</DialogTitle>
                      <DialogDescription>
                        Quyidagi ma’lumotlarni o‘zgartiring va “Saqlash” tugmasini bosing.
                      </DialogDescription>
                    </DialogHeader>
                    <div className='grid gap-4 py-4'>
                      <div className='grid gap-2'>
                        <Label htmlFor='title'>Nomi</Label>
                        <Input
                          id='title'
                          defaultValue={p.title}
                          onChange={(e) => setEditingProduct(prev => ({ ...prev, title: e.target.value }))}
                        />
                      </div>
                      <div className='grid gap-2'>
                        <Label htmlFor='price'>Narxi</Label>
                        <Input
                          id='price'
                          type='number'
                          defaultValue={p.price}
                          onChange={(e) => setEditingProduct(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                        />
                      </div>
                      <div className='grid gap-2'>
                        <Label htmlFor='description'>Tavsifi</Label>
                        <Textarea
                          id='description'
                          defaultValue={p.description}
                          onChange={(e) => setEditingProduct(prev => ({ ...prev, description: e.target.value }))}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button
                          onClick={() => handleUpdateProduct(p.id)}
                        >

                          Saqlash
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">O‘chirish</Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Ishonchingiz komilmi?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Bu amalni qaytarib bo'lmaydi. Bu mahsulotni butunlay
                        o'chirib tashlaydi.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => deleteProduct(p.id)}
                      >
                        O'chirish
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default App
