import { db } from "./db";
import { eq, and, desc, sql, lt } from "drizzle-orm";
import {
  users,
  companies,
  products,
  customers,
  invoices,
  quotes,
  transactions,
  invoiceItems,
  quoteItems,
  type User,
  type UpsertUser,
  type Company,
  type InsertCompany,
  type Product,
  type InsertProduct,
  type Customer,
  type InsertCustomer,
  type Invoice,
  type InsertInvoice,
  type Quote,
  type InsertQuote,
  type Transaction,
  type InsertTransaction,
  type InvoiceItem,
  type InsertInvoiceItem,
  type QuoteItem,
  type InsertQuoteItem,
} from "@shared/schema";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getUserWithCompany(id: string): Promise<(User & { company: Company | null }) | undefined>;
  
  // Company operations
  createCompany(company: InsertCompany): Promise<Company>;
  getCompany(id: string): Promise<Company | undefined>;
  
  // Product operations
  getProducts(companyId: string): Promise<Product[]>;
  getLowStockProducts(companyId: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, companyId: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string, companyId: string): Promise<void>;
  
  // Customer operations
  getCustomers(companyId: string): Promise<Customer[]>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  
  // Invoice operations
  getInvoices(companyId: string): Promise<Invoice[]>;
  getInvoice(id: string, companyId: string): Promise<Invoice | undefined>;
  createInvoice(invoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<Invoice>;
  updateInvoice(id: string, companyId: string, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined>;
  deleteInvoice(id: string, companyId: string): Promise<void>;
  
  // Quote operations
  getQuotes(companyId: string): Promise<Quote[]>;
  getQuote(id: string, companyId: string): Promise<Quote | undefined>;
  createQuote(quote: InsertQuote, items: InsertQuoteItem[]): Promise<Quote>;
  updateQuote(id: string, companyId: string, quote: Partial<InsertQuote>): Promise<Quote | undefined>;
  deleteQuote(id: string, companyId: string): Promise<void>;
  
  // Transaction operations
  getTransactions(companyId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  
  // Dashboard metrics
  getDashboardMetrics(companyId: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserWithCompany(id: string): Promise<(User & { company: Company | null }) | undefined> {
    const [result] = await db
      .select()
      .from(users)
      .leftJoin(companies, eq(users.companyId, companies.id))
      .where(eq(users.id, id));
    
    if (!result) return undefined;
    
    return {
      ...result.users,
      company: result.companies,
    };
  }

  // Company operations
  async createCompany(companyData: InsertCompany): Promise<Company> {
    const [company] = await db.insert(companies).values(companyData).returning();
    return company;
  }

  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company;
  }

  // Product operations
  async getProducts(companyId: string): Promise<Product[]> {
    return db.select().from(products).where(eq(products.companyId, companyId));
  }

  async getLowStockProducts(companyId: string): Promise<Product[]> {
    return db
      .select()
      .from(products)
      .where(
        and(
          eq(products.companyId, companyId),
          sql`${products.stock} < ${products.reorderLevel}`
        )
      );
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async updateProduct(id: string, companyId: string, productData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [product] = await db
      .update(products)
      .set(productData)
      .where(and(eq(products.id, id), eq(products.companyId, companyId)))
      .returning();
    return product;
  }

  async deleteProduct(id: string, companyId: string): Promise<void> {
    await db.delete(products).where(and(eq(products.id, id), eq(products.companyId, companyId)));
  }

  // Customer operations
  async getCustomers(companyId: string): Promise<Customer[]> {
    return db.select().from(customers).where(eq(customers.companyId, companyId));
  }

  async createCustomer(customerData: InsertCustomer): Promise<Customer> {
    const [customer] = await db.insert(customers).values(customerData).returning();
    return customer;
  }

  // Invoice operations
  async getInvoices(companyId: string): Promise<Invoice[]> {
    return db
      .select()
      .from(invoices)
      .where(eq(invoices.companyId, companyId))
      .orderBy(desc(invoices.createdAt));
  }

  async getInvoice(id: string, companyId: string): Promise<Invoice | undefined> {
    const [invoice] = await db.select().from(invoices).where(and(eq(invoices.id, id), eq(invoices.companyId, companyId)));
    return invoice;
  }

  async createInvoice(invoiceData: InsertInvoice, items: InsertInvoiceItem[]): Promise<Invoice> {
    const [invoice] = await db.insert(invoices).values(invoiceData).returning();
    
    if (items.length > 0) {
      await db.insert(invoiceItems).values(
        items.map(item => ({ ...item, invoiceId: invoice.id }))
      );
    }
    
    return invoice;
  }

  async updateInvoice(id: string, companyId: string, invoiceData: Partial<InsertInvoice>): Promise<Invoice | undefined> {
    const [invoice] = await db
      .update(invoices)
      .set({ ...invoiceData, updatedAt: new Date() })
      .where(and(eq(invoices.id, id), eq(invoices.companyId, companyId)))
      .returning();
    return invoice;
  }

  async deleteInvoice(id: string, companyId: string): Promise<void> {
    await db.delete(invoices).where(and(eq(invoices.id, id), eq(invoices.companyId, companyId)));
  }

  // Quote operations
  async getQuotes(companyId: string): Promise<Quote[]> {
    return db
      .select()
      .from(quotes)
      .where(eq(quotes.companyId, companyId))
      .orderBy(desc(quotes.createdAt));
  }

  async getQuote(id: string, companyId: string): Promise<Quote | undefined> {
    const [quote] = await db.select().from(quotes).where(and(eq(quotes.id, id), eq(quotes.companyId, companyId)));
    return quote;
  }

  async createQuote(quoteData: InsertQuote, items: InsertQuoteItem[]): Promise<Quote> {
    const [quote] = await db.insert(quotes).values(quoteData).returning();
    
    if (items.length > 0) {
      await db.insert(quoteItems).values(
        items.map(item => ({ ...item, quoteId: quote.id }))
      );
    }
    
    return quote;
  }

  async updateQuote(id: string, companyId: string, quoteData: Partial<InsertQuote>): Promise<Quote | undefined> {
    const [quote] = await db
      .update(quotes)
      .set({ ...quoteData, updatedAt: new Date() })
      .where(and(eq(quotes.id, id), eq(quotes.companyId, companyId)))
      .returning();
    return quote;
  }

  async deleteQuote(id: string, companyId: string): Promise<void> {
    await db.delete(quotes).where(and(eq(quotes.id, id), eq(quotes.companyId, companyId)));
  }

  // Transaction operations
  async getTransactions(companyId: string): Promise<Transaction[]> {
    return db
      .select()
      .from(transactions)
      .where(eq(transactions.companyId, companyId))
      .orderBy(desc(transactions.transactionDate));
  }

  async createTransaction(transactionData: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(transactionData).returning();
    return transaction;
  }

  // Dashboard metrics
  async getDashboardMetrics(companyId: string): Promise<any> {
    // Get total sales
    const [salesResult] = await db
      .select({ total: sql<number>`COALESCE(SUM(${invoices.total}), 0)` })
      .from(invoices)
      .where(and(eq(invoices.companyId, companyId), eq(invoices.status, 'paid')));

    // Get total transactions count
    const [transactionsResult] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(transactions)
      .where(eq(transactions.companyId, companyId));

    // Get profit (sum of paid invoices minus costs - simplified)
    const [profitResult] = await db
      .select({ total: sql<number>`COALESCE(SUM(${invoices.total} - ${invoices.discount}), 0)` })
      .from(invoices)
      .where(and(eq(invoices.companyId, companyId), eq(invoices.status, 'paid')));

    // Get items sold (simplified - count of invoice items)
    const [itemsResult] = await db
      .select({ count: sql<number>`COALESCE(SUM(${invoiceItems.quantity}), 0)` })
      .from(invoiceItems)
      .innerJoin(invoices, eq(invoiceItems.invoiceId, invoices.id))
      .where(eq(invoices.companyId, companyId));

    return {
      totalSales: Number(salesResult.total),
      totalTransactions: Number(transactionsResult.count),
      profit: Number(profitResult.total),
      itemsSold: Number(itemsResult.count),
    };
  }
}

export const storage = new DatabaseStorage();
