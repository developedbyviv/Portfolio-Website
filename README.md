# DevOps Engineer Portfolio - Vivek Singh

A modern, professional portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features a terminal-inspired dark theme optimized for showcasing DevOps engineering skills and experience.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15+, React 19, TypeScript, Tailwind CSS
- **Terminal-Inspired Design**: Professional DevOps aesthetic with glassmorphism effects
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **SEO Optimized**: Comprehensive meta tags and semantic HTML
- **Fast Performance**: Built with Next.js App Router for optimal speed
- **Smooth Animations**: Terminal-style typing effects and transitions
- **ATS-Friendly Content**: Professional content optimized for recruiting systems

## 📋 Prerequisites

- Node.js 18+ and npm
- Basic knowledge of terminal/command line

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Update Personal Information

1. **Contact Links**: Edit `/src/components/Footer.tsx` and `/src/components/Contact.tsx`
   - Update GitHub URL
   - Update LinkedIn URL
   - Update Email address

2. **Resume**: Replace `/public/resume.pdf` with your own resume

3. **Content**: Customize the following components:
   - `/src/components/Hero.tsx` - Name and headline
   - `/src/components/About.tsx` - Background and experience
   - `/src/components/Skills.tsx` - Technical skills
   - `/src/components/Projects.tsx` - Project details
   - `/src/components/Experience.tsx` - Work experience
   - `/src/components/Certifications.tsx` - Certifications

### Customize Colors

Edit `/tailwind.config.ts` to modify the terminal color palette:
- `terminal-green`: Primary accent color
- `terminal-cyan`: Secondary accent color
- `terminal-blue`: Additional accent color
- Background colors and more

## 📁 Project Structure

```
myPortfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with SEO
│   │   ├── page.tsx             # Main page
│   │   └── globals.css          # Global styles
│   └── components/
│       ├── Header.tsx           # Navigation
│       ├── Footer.tsx           # Footer with social links
│       ├── Hero.tsx             # Hero section
│       ├── About.tsx            # About section
│       ├── Skills.tsx           # Skills section
│       ├── Projects.tsx         # Projects section
│       ├── Experience.tsx       # Experience section
│       ├── Certifications.tsx   # Certifications section
│       └── Contact.tsx          # Contact section
├── public/
│   └── resume.pdf              # Your resume (add your own)
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
└── package.json                # Dependencies
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway
- Any Node.js hosting platform

## 📝 To-Do After Setup

- [ ] Add your resume PDF to `/public/resume.pdf`
- [ ] Update all contact information
- [ ] Customize project descriptions
- [ ] Add your certificationdetails
- [ ] Update experience details
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit for performance
- [ ] Add Google Analytics (optional)

## 🎯 Built For

This portfolio is specifically designed for DevOps Engineers targeting ₹10-12 LPA roles in India with:
- Professional, recruiter-friendly design
- Technical/terminal aesthetic
- ATS-optimized content
- Clear presentation of DevOps skills and experience

## 📄 License

This project is open source and available for personal use.

## 🤝 Support

For questions or issues, please open an issue on the repository.

---

**Built with** ❤️ **using Next.js, TypeScript, and Tailwind CSS**
