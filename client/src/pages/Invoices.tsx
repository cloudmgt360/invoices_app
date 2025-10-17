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
import { Plus, Eye, Edit, Trash2, Download } from "lucide-react";
import { Link } from "wouter";

interface Invoice {
  id: string;
  number: string;
  customer: string;
  date: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

export default function Invoices() {
  // TODO: Remove mock data - fetch from API
  const [invoices] = useState<Invoice[]>([
    { id: '1', number: 'INV-001', customer: 'Acme Corp', date: 'Jan 15, 2024', amount: 5420, status: 'paid' },
    { id: '2', number: 'INV-002', customer: 'TechStart Inc', date: 'Jan 14, 2024', amount: 3200, status: 'sent' },
    { id: '3', number: 'INV-003', customer: 'Global Solutions', date: 'Jan 13, 2024', amount: 8900, status: 'paid' },
    { id: '4', number: 'INV-004', customer: 'SmartBiz LLC', date: 'Jan 10, 2024', amount: 2100, status: 'overdue' },
    { id: '5', number: 'INV-005', customer: 'Digital Ventures', date: 'Jan 09, 2024', amount: 6750, status: 'draft' },
  ]);

  const getStatusVariant = (status: Invoice['status']) => {
    switch (status) {
      case 'paid':
        return 'default';
      case 'sent':
        return 'secondary';
      case 'draft':
        return 'outline';
      case 'overdue':
        return 'destructive';
    }
  };

  const handleView = (id: string) => {
    console.log('View invoice:', id);
  };

  const handleEdit = (id: string) => {
    console.log('Edit invoice:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete invoice:', id);
  };

  const handleDownload = (id: string) => {
    console.log('Download PDF:', id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage and track your invoices</p>
        </div>
        <Link href="/invoices/create">
          <Button data-testid="button-create-invoice">
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice Number</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id} data-testid={`row-invoice-${invoice.id}`}>
                  <TableCell className="font-mono font-semibold">{invoice.number}</TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                  <TableCell className="font-semibold">${invoice.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleView(invoice.id)}
                        data-testid={`button-view-${invoice.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleEdit(invoice.id)}
                        data-testid={`button-edit-${invoice.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDownload(invoice.id)}
                        data-testid={`button-download-${invoice.id}`}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(invoice.id)}
                        data-testid={`button-delete-${invoice.id}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
