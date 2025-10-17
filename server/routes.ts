import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { isAuthenticated, type AuthRequest } from "./supabaseAuth";
import { z } from "zod";
import { insertProductSchema, insertCustomerSchema, insertInvoiceSchema, insertCompanySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      let userWithCompany = await storage.getUserWithCompany(userId);
      
      // If user doesn't exist in our database, create them from Supabase metadata
      if (!userWithCompany) {
        await storage.upsertUser({
          id: userId,
          companyId: null,
          email: req.user!.email || '',
          firstName: req.user!.user_metadata?.first_name || '',
          lastName: req.user!.user_metadata?.last_name || '',
        });
        
        userWithCompany = await storage.getUserWithCompany(userId);
      }

      res.json(userWithCompany);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Company setup (for first-time users)
  app.post('/api/companies', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const companyData = insertCompanySchema.parse(req.body);
      
      const company = await storage.createCompany(companyData);
      
      // Update user with company ID
      await storage.upsertUser({
        id: userId,
        companyId: company.id,
        email: req.user!.email || '',
        firstName: req.user!.user_metadata?.first_name || '',
        lastName: req.user!.user_metadata?.last_name || '',
      });

      res.json(company);
    } catch (error: any) {
      console.error("Error creating company:", error);
      res.status(400).json({ message: error.message || "Failed to create company" });
    }
  });

  // Dashboard metrics
  app.get('/api/dashboard/metrics', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const metrics = await storage.getDashboardMetrics(user.companyId);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching metrics:", error);
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  // Products
  app.get('/api/products', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const products = await storage.getProducts(user.companyId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get('/api/products/low-stock', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const products = await storage.getLowStockProducts(user.companyId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching low stock products:", error);
      res.status(500).json({ message: "Failed to fetch low stock products" });
    }
  });

  app.post('/api/products', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const productData = insertProductSchema.parse({ ...req.body, companyId: user.companyId });
      const product = await storage.createProduct(productData);
      res.json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      res.status(400).json({ message: error.message || "Failed to create product" });
    }
  });

  app.patch('/api/products/:id', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const product = await storage.updateProduct(id, user.companyId, req.body);
      
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json(product);
    } catch (error: any) {
      console.error("Error updating product:", error);
      res.status(400).json({ message: error.message || "Failed to update product" });
    }
  });

  app.delete('/api/products/:id', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      await storage.deleteProduct(id, user.companyId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Customers
  app.get('/api/customers', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const customers = await storage.getCustomers(user.companyId);
      res.json(customers);
    } catch (error) {
      console.error("Error fetching customers:", error);
      res.status(500).json({ message: "Failed to fetch customers" });
    }
  });

  app.post('/api/customers', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const customerData = insertCustomerSchema.parse({ ...req.body, companyId: user.companyId });
      const customer = await storage.createCustomer(customerData);
      res.json(customer);
    } catch (error: any) {
      console.error("Error creating customer:", error);
      res.status(400).json({ message: error.message || "Failed to create customer" });
    }
  });

  // Invoices
  app.get('/api/invoices', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const invoices = await storage.getInvoices(user.companyId);
      res.json(invoices);
    } catch (error) {
      console.error("Error fetching invoices:", error);
      res.status(500).json({ message: "Failed to fetch invoices" });
    }
  });

  app.post('/api/invoices', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const { items, ...invoiceData } = req.body;
      
      // Convert date strings to Date objects
      if (invoiceData.invoiceDate && typeof invoiceData.invoiceDate === 'string') {
        invoiceData.invoiceDate = new Date(invoiceData.invoiceDate);
      }
      if (invoiceData.dueDate && typeof invoiceData.dueDate === 'string') {
        invoiceData.dueDate = new Date(invoiceData.dueDate);
      }
      
      const invoice = await storage.createInvoice(
        { ...invoiceData, companyId: user.companyId },
        items || []
      );
      res.json(invoice);
    } catch (error: any) {
      console.error("Error creating invoice:", error);
      res.status(400).json({ message: error.message || "Failed to create invoice" });
    }
  });

  app.patch('/api/invoices/:id', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      const invoice = await storage.updateInvoice(id, user.companyId, req.body);
      
      if (!invoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }

      res.json(invoice);
    } catch (error: any) {
      console.error("Error updating invoice:", error);
      res.status(400).json({ message: error.message || "Failed to update invoice" });
    }
  });

  app.delete('/api/invoices/:id', isAuthenticated, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const user = await storage.getUser(userId);
      
      if (!user?.companyId) {
        return res.status(400).json({ message: "User not associated with a company" });
      }

      await storage.deleteInvoice(id, user.companyId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting invoice:", error);
      res.status(500).json({ message: "Failed to delete invoice" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
