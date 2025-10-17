import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { isAuthenticated, type AuthRequest } from "./supabaseAuth";
import { z } from "zod";
import { insertProductSchema, insertCustomerSchema, insertInvoiceSchema, insertCompanySchema } from "@shared/schema";
import Stripe from "stripe";

// Initialize Stripe (will use test keys for development)
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2025-09-30.clover" })
  : null;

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

  // Stripe subscription routes (from javascript_stripe blueprint)
  app.post('/api/create-subscription', isAuthenticated, async (req: AuthRequest, res) => {
    if (!stripe) {
      return res.status(500).json({ message: "Stripe is not configured" });
    }

    try {
      const userId = req.user!.id;
      const userWithCompany = await storage.getUserWithCompany(userId);
      
      if (!userWithCompany?.company) {
        return res.status(400).json({ message: "User must create a company first" });
      }

      const company = userWithCompany.company;

      // If subscription already exists and is active, reject the request
      if (company.stripeSubscriptionId && company.subscriptionStatus === 'active') {
        return res.status(400).json({ 
          message: "Company already has an active subscription",
          subscriptionStatus: company.subscriptionStatus 
        });
      }

      // If subscription exists but payment is incomplete, return existing client secret
      if (company.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(company.stripeSubscriptionId, {
          expand: ['latest_invoice.payment_intent'],
        });
        
        // Only return existing payment intent if subscription is not active
        if (subscription.status !== 'active') {
          const latestInvoice = subscription.latest_invoice;
          
          if (latestInvoice && typeof latestInvoice === 'object') {
            const stripeInvoice = latestInvoice as any;
            if (stripeInvoice.payment_intent) {
              const paymentIntent = typeof stripeInvoice.payment_intent === 'object'
                ? stripeInvoice.payment_intent
                : await stripe.paymentIntents.retrieve(stripeInvoice.payment_intent);
              
              return res.json({
                subscriptionId: subscription.id,
                clientSecret: paymentIntent.client_secret,
              });
            }
          }
        }
      }

      // Create Stripe customer if not exists
      let stripeCustomerId = company.stripeCustomerId;
      if (!stripeCustomerId) {
        const customer = await stripe.customers.create({
          email: company.email,
          name: company.name,
          metadata: {
            companyId: company.id,
          },
        });
        stripeCustomerId = customer.id;
        await storage.updateCompanySubscription(company.id, { stripeCustomerId });
      }

      // Create subscription
      const priceId = process.env.STRIPE_PRICE_ID || 'price_1234'; // Set in Vercel env
      const subscription = await stripe.subscriptions.create({
        customer: stripeCustomerId,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        payment_settings: { save_default_payment_method: 'on_subscription' },
        expand: ['latest_invoice.payment_intent'],
      });

      // Update company with subscription info
      await storage.updateCompanySubscription(company.id, {
        stripeSubscriptionId: subscription.id,
        subscriptionStatus: subscription.status,
      });

      const latestInvoice = subscription.latest_invoice;
      let clientSecret = null;
      if (latestInvoice && typeof latestInvoice === 'object') {
        const stripeInvoice = latestInvoice as any;
        if (stripeInvoice.payment_intent && typeof stripeInvoice.payment_intent === 'object') {
          clientSecret = stripeInvoice.payment_intent.client_secret;
        }
      }

      res.json({
        subscriptionId: subscription.id,
        clientSecret,
      });
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      res.status(400).json({ message: error.message || "Failed to create subscription" });
    }
  });

  // Stripe webhook handler
  app.post('/api/stripe-webhook', async (req, res) => {
    if (!stripe) {
      return res.status(500).json({ message: "Stripe is not configured" });
    }

    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!sig || !webhookSecret) {
      return res.status(400).send('Webhook signature or secret missing');
    }

    try {
      const event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);

      switch (event.type) {
        case 'customer.subscription.updated':
        case 'customer.subscription.deleted': {
          const subscription = event.data.object as Stripe.Subscription;
          const companyId = subscription.metadata?.companyId;
          
          if (companyId) {
            await storage.updateCompanySubscription(companyId, {
              subscriptionStatus: subscription.status,
            });
          }
          break;
        }
        case 'invoice.payment_succeeded': {
          const stripeInvoice = event.data.object as any;
          const sub = stripeInvoice.subscription;
          const subscriptionId = typeof sub === 'string' ? sub : sub?.id;
          
          if (subscriptionId) {
            const subscription = await stripe.subscriptions.retrieve(subscriptionId);
            const companyId = subscription.metadata?.companyId;
            
            if (companyId) {
              await storage.updateCompanySubscription(companyId, {
                subscriptionStatus: 'active',
              });
            }
          }
          break;
        }
      }

      res.json({ received: true });
    } catch (error: any) {
      console.error("Webhook error:", error);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
