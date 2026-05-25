# Savin Bhandari Resume Website

A modern, responsive resume website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Features

- **Responsive Design**: Mobile-first approach works on all screen sizes
- **Modern Stack**: Next.js 14, React, TypeScript, Tailwind CSS
- **Fast Performance**: Built with Turbopack for ultra-fast development
- **SEO Ready**: Optimized for search engines
- **Pages Included**:
  - **Home**: Hero section with featured projects
  - **About/Resume**: Experience, skills, and education
  - **Portfolio**: Showcase of projects with images and descriptions
  - **Blog**: Articles and insights with individual post pages

## 📁 Project Structure

```
src/
├── app/               # Next.js pages & layout
│   ├── about/        # About/Resume page
│   ├── blog/         # Blog listing and dynamic posts
│   ├── portfolio/    # Portfolio page
│   ├── layout.tsx    # Root layout with Header & Footer
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── components/       # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ExperienceCard.tsx
│   ├── ProjectCard.tsx
│   └── BlogCard.tsx
└── data/            # Sample content (replace with your data)
    ├── resume.ts
    ├── portfolio.ts
    └── blog.ts
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3001 in your browser
```

## 📝 Customization Guide

### 1. **Update Your Information**

**Home Page** - Edit `src/app/page.tsx`:

- Update your name, headline, and introduction
- Add your own project descriptions

**About/Resume** - Edit `src/data/resume.ts`:

- Add your experience entries
- Update your skills and categories
- Add your education details

**Portfolio** - Edit `src/data/portfolio.ts`:

- Replace project titles and descriptions
- Update project images (use image URLs or local images)
- Add links to your actual projects and GitHub repos

**Blog** - Edit `src/data/blog.ts`:

- Update blog post titles, excerpts, and content
- Modify dates and tags
- Add your own articles

### 2. **Customize Styling**

All styles use **Tailwind CSS**. Main colors:

- Primary: Blue (`blue-600`, `blue-400`)
- Background: Slate (`slate-900` for dark sections)
- Accents: Cyan (`cyan-400`)

To change the color scheme, search for these Tailwind classes in components and update them.

**Tailwind config**: `tailwind.config.ts`

### 3. **Update Navigation & Branding**

**Header Logo** - Edit `src/components/Header.tsx`:

- Line 17: Change "SB" to your initials
- Update navigation links if needed

**Footer** - Edit `src/components/Footer.tsx`:

- Update social media links (GitHub, LinkedIn, Twitter)
- Change contact email
- Update company/personal description

### 4. **Replace Images**

Project images use placeholder URLs from Unsplash. To use your own:

- Upload images to `/public` folder
- Or use external image URLs
- Update image URLs in `src/data/portfolio.ts`

### 5. **Deploy Your Website**

#### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

#### Option 2: GitHub Pages

1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Select main branch as source

#### Option 3: Other Platforms

Works with Netlify, AWS Amplify, and any Node.js hosting.

## 🚀 Features to Add (Incremental Improvements)

- [ ] Dark mode toggle
- [ ] Contact form with email integration
- [ ] Testimonials/References section
- [ ] Download resume as PDF
- [ ] Newsletter signup
- [ ] Search functionality for blog
- [ ] Comment system for blog posts
- [ ] Social media share buttons
- [ ] Smooth scroll animations
- [ ] Syntax highlighting for code blocks

## 📚 Next Steps

1. **Personalize Content**: Update all data files with your actual information
2. **Add Real Projects**: Replace portfolio items with your work
3. **Write Blog Posts**: Add meaningful articles to the blog
4. **Connect Social Links**: Update URLs to your actual profiles
5. **Deploy**: Push to production and share with the world!

## 🔗 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Best Practices](https://react.dev)

## 📞 Support

For issues or questions about the setup, check the Next.js documentation or reach out to the developer.

---

Happy coding! 🎉
