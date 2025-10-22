# Deploying to Netlify via GitHub

This pitch deck is configured for easy deployment to Netlify from your GitHub repository.

## Quick Setup

### 1. Push to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Variable Valley Pitch Deck"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Netlify

1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Netlify will auto-detect the settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

### 3. Your Site is Live!

- Netlify will provide a random URL like `random-name-123.netlify.app`
- You can customize this in Site settings → Domain management
- Every push to `main` will trigger automatic redeployment

## Configuration Files

- **netlify.toml**: Build and redirect configuration
  - Handles SPA routing
  - Sets caching headers for optimal performance
  - Security headers included

## Build Process

The build command `npm run build`:
1. Compiles TypeScript
2. Bundles React components with Vite
3. Optimizes images and assets
4. Outputs static files to `/dist`

## Environment Variables

If you add environment variables later:
1. Go to Netlify dashboard
2. Site settings → Environment variables
3. Add variables prefixed with `VITE_` for frontend access

## Troubleshooting

**Build fails**:
- Check that `package.json` has `"build": "vite build"` script
- Ensure all dependencies are in `package.json` (not just devDependencies)

**404 errors on routes**:
- Verify `netlify.toml` is in the root directory
- Check the redirect rules are configured

**Images not loading**:
- Ensure images are in `attached_assets/` directory
- Verify import paths use `@assets/` alias

## Custom Domain

To use your own domain:
1. Netlify dashboard → Domain settings
2. Add custom domain
3. Follow DNS configuration instructions

## Performance

The site is optimized with:
- ✅ Asset caching (1 year)
- ✅ Gzip/Brotli compression
- ✅ Security headers
- ✅ Fast CDN delivery
- ✅ Automatic HTTPS

---

**Ready to present your pitch deck to the world! 🚀**
