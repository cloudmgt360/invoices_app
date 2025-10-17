# Vercel Deployment Guide

## Environment Variables

Configure these environment variables in your Vercel project settings:

### Required: Supabase Authentication
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**How to get these:**
1. Go to https://supabase.com/dashboard
2. Select your project
3. Go to Settings → API
4. Copy the Project URL and anon/public key

### Required: Database (PostgreSQL)
```
DATABASE_URL=your_postgresql_connection_string
```

**Options:**
- Use Vercel Postgres (recommended)
- Use Supabase Postgres (included with Supabase)
- Use external PostgreSQL provider (Neon, Railway, etc.)

### Required: Stripe Subscription
```
VITE_STRIPE_PUBLIC_KEY=pk_live_...  # or pk_test_... for testing
STRIPE_SECRET_KEY=sk_live_...       # or sk_test_... for testing
STRIPE_PRICE_ID=price_...            # Your subscription price ID
STRIPE_WEBHOOK_SECRET=whsec_...      # Webhook signing secret
```

**How to get Stripe keys:**
1. Go to https://dashboard.stripe.com/apikeys
2. **Test Mode:** Use `pk_test_...` and `sk_test_...` for development
3. **Live Mode:** Use `pk_live_...` and `sk_live_...` for production

**How to create a subscription price:**
1. Go to https://dashboard.stripe.com/products
2. Create a new product (e.g., "Monthly Subscription")
3. Add a recurring price (e.g., $29/month)
4. Copy the Price ID (starts with `price_`)
5. Set it as `STRIPE_PRICE_ID`

**How to set up webhooks:**
1. Go to https://dashboard.stripe.com/webhooks
2. Click "Add endpoint"
3. URL: `https://your-app.vercel.app/api/stripe-webhook`
4. Select events to listen for:
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
5. Copy the "Signing secret" (starts with `whsec_`)
6. Set it as `STRIPE_WEBHOOK_SECRET`

### Optional: Session Management
```
SESSION_SECRET=your_random_secret_key
```

Generate a secure random string:
```bash
openssl rand -base64 32
```

## Deployment Steps

### 1. Prepare Your Repository

Make sure your code is pushed to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure the project:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. Add all environment variables listed above

5. Deploy!

### 3. Set Up Database

#### Option A: Vercel Postgres (Recommended)
1. In your Vercel project, go to Storage → Create Database → Postgres
2. This automatically sets `DATABASE_URL`
3. Run migrations using Vercel CLI:
   ```bash
   vercel env pull .env.local
   npm run db:push
   ```

#### Option B: Use Supabase Database
1. In Supabase, go to Settings → Database
2. Copy the Connection String (Transaction mode)
3. Add it as `DATABASE_URL` in Vercel

### 4. Configure Stripe Webhook

After deployment, update your Stripe webhook URL:
1. Go to https://dashboard.stripe.com/webhooks
2. Update the endpoint URL to: `https://your-app.vercel.app/api/stripe-webhook`

## Post-Deployment

### Run Database Migrations

Using Vercel CLI:
```bash
vercel env pull .env.local
npm run db:push
```

Or connect directly to your database and run:
```bash
DATABASE_URL="your_connection_string" npm run db:push
```

### Test the Application

1. Create a Supabase account
2. Create a company
3. Navigate to `/subscribe` to test subscription flow
4. Use Stripe test cards:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
   - Use any future expiry date and any CVC

## Troubleshooting

### Build Errors

If you get TypeScript errors during build:
```bash
npm run build
```

Fix any type errors before deploying.

### Database Connection Issues

- Ensure `DATABASE_URL` is set correctly
- Check that your database allows connections from Vercel's IP ranges
- For Supabase: Use "Transaction" mode connection string, not "Session" mode

### Stripe Webhook Not Working

- Verify `STRIPE_WEBHOOK_SECRET` is set correctly
- Check webhook logs in Stripe Dashboard
- Ensure your endpoint URL is correct: `https://your-app.vercel.app/api/stripe-webhook`
- Make sure you're using the correct environment (test vs live)

### Authentication Issues

- Verify both Supabase keys are set
- Check that `VITE_SUPABASE_URL` starts with `https://`
- Ensure `VITE_SUPABASE_ANON_KEY` is the anon/public key, not the service role key

## Environment Variables Checklist

Before deploying, ensure you have:

- [ ] `VITE_SUPABASE_URL`
- [ ] `VITE_SUPABASE_ANON_KEY`
- [ ] `DATABASE_URL`
- [ ] `VITE_STRIPE_PUBLIC_KEY`
- [ ] `STRIPE_SECRET_KEY`
- [ ] `STRIPE_PRICE_ID`
- [ ] `STRIPE_WEBHOOK_SECRET`
- [ ] `SESSION_SECRET` (optional)

## Development vs Production

### Test/Development Environment
- Use Stripe test keys (`pk_test_...`, `sk_test_...`)
- Use Stripe test price ID
- Use Supabase test project
- Test webhook endpoint: Use Stripe CLI for local testing

### Production Environment
- Use Stripe live keys (`pk_live_...`, `sk_live_...`)
- Use Stripe live price ID
- Use Supabase production project
- Production webhook endpoint: `https://your-app.vercel.app/api/stripe-webhook`

## Next Steps

After successful deployment:

1. **Set up custom domain** (optional)
   - Add domain in Vercel project settings
   - Update Stripe webhook URL with new domain

2. **Monitor your application**
   - Check Vercel logs for errors
   - Monitor Stripe webhooks
   - Check database performance

3. **Enable analytics** (optional)
   - Vercel Analytics
   - Stripe Dashboard for payment metrics

## Support

- **Vercel:** https://vercel.com/docs
- **Stripe:** https://stripe.com/docs
- **Supabase:** https://supabase.com/docs
