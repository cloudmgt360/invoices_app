import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
}

export default function Products() {
  // TODO: Remove mock data - fetch from API
  const [products] = useState<Product[]>([
    { id: '1', name: 'Premium Widget', sku: 'WDG-001', category: 'Widgets', price: 49.99, stock: 125 },
    { id: '2', name: 'Basic Tool', sku: 'TL-102', category: 'Tools', price: 29.99, stock: 3 },
    { id: '3', name: 'Pro Service Kit', sku: 'SK-203', category: 'Kits', price: 199.99, stock: 8 },
    { id: '4', name: 'Standard Widget', sku: 'WDG-002', category: 'Widgets', price: 34.99, stock: 89 },
    { id: '5', name: 'Advanced Tool', sku: 'TL-103', category: 'Tools', price: 79.99, stock: 45 },
  ]);

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { variant: 'destructive' as const, label: 'Out of Stock' };
    if (stock < 10) return { variant: 'secondary' as const, label: 'Low Stock', className: 'bg-chart-3/10 text-chart-3 border-chart-3/20' };
    return { variant: 'default' as const, label: 'In Stock', className: 'bg-chart-2/10 text-chart-2 border-chart-2/20' };
  };

  const handleEdit = (id: string) => {
    console.log('Edit product:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete product:', id);
  };

  const handleAddProduct = () => {
    console.log('Add new product');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground mt-1">Manage your inventory and product catalog</p>
        </div>
        <Button onClick={handleAddProduct} data-testid="button-add-product">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => {
                const stockStatus = getStockStatus(product.stock);
                return (
                  <TableRow key={product.id} data-testid={`row-product-${product.id}`}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="font-semibold">${product.price.toFixed(2)}</TableCell>
                    <TableCell>{product.stock} units</TableCell>
                    <TableCell>
                      <Badge variant={stockStatus.variant} className={stockStatus.className}>
                        {stockStatus.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleEdit(product.id)}
                          data-testid={`button-edit-${product.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDelete(product.id)}
                          data-testid={`button-delete-${product.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
