# Munim Shahriar - Portfolio Website

A professional, architectural-style portfolio website showcasing Munim Shahriar's work as a web developer and designer. Built with modern web technologies and featuring a clean, minimal design aesthetic.

## 🎨 Design Philosophy

This portfolio embodies an architectural design approach with:
- **Minimal & Clean**: Sharp, precise layouts with intentional spacing
- **Professional**: High-end studio aesthetic with strong typography
- **Structured**: Grid-based layouts inspired by architectural plans
- **Timeless**: Neutral color palette with strategic accent colors
- **Responsive**: Fully fluid design across all devices

## 🚀 Features

### Core Sections
- **Hero Section**: Fullscreen landing with bold typography and smooth scroll
- **About Me**: Split layout with portrait and professional background
- **Skills**: Modular cards organized by technology categories
- **Projects**: Large image blocks with detailed case study modals
- **Achievements**: Clean vertical list with statistics and recognition
- **Contact**: Minimal form with social media integration

### Technical Features
- **Smooth Scrolling**: Lenis integration for buttery-smooth page navigation
- **Animations**: Framer Motion for subtle, professional animations
- **Responsive Design**: Mobile-first approach with fluid layouts
- **Performance Optimized**: Fast loading with optimized assets
- **Accessibility**: WCAG compliant with proper focus management
- **SEO Ready**: Meta tags, structured data, and social sharing

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Custom CSS with CSS Variables
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Munim94s/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Customization

### Colors & Theme
The design system uses CSS variables for easy customization:

```css
:root {
  --accent-color: #1e3a8a;     /* Primary accent color */
  --bg-primary: #ffffff;        /* Main background */
  --bg-secondary: #f8fafc;      /* Secondary background */
  --text-primary: #0f172a;      /* Primary text */
  --text-secondary: #64748b;    /* Secondary text */
}
```

### Content Updates
- **Personal Info**: Update contact details in `Contact.jsx`
- **Projects**: Modify project data in `Projects.jsx`
- **Skills**: Edit skill categories in `Skills.jsx`
- **About**: Update personal description in `About.jsx`

### Images & Assets
- Replace placeholder images in the `public` folder
- Update project images in the projects data
- Add your portrait photo to replace the placeholder

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎨 Design System

### Typography
- **Primary Font**: Inter (Sans-serif)
- **Secondary Font**: Georgia (Serif)
- **Font Weights**: 300, 400, 500, 600, 700, 800

### Spacing
- **Base Unit**: 1rem (16px)
- **Scale**: 0.25rem, 0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem

### Components
- **Cards**: Subtle shadows with hover effects
- **Buttons**: Clean geometric outlines
- **Forms**: Minimal styling with focus states
- **Navigation**: Fixed header with smooth transitions

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch
3. Custom domain configuration available

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure custom domain if needed

### Other Platforms
The static build can be deployed to any hosting platform:
- GitHub Pages
- AWS S3
- Firebase Hosting
- Any static hosting service

## 📈 Performance

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Development

### Project Structure
```
src/
├── components/          # React components
│   ├── Hero.jsx        # Landing section
│   ├── About.jsx       # About section
│   ├── Skills.jsx      # Skills section
│   ├── Projects.jsx    # Projects section
│   ├── Achievements.jsx # Achievements section
│   ├── Contact.jsx     # Contact section
│   └── Navigation.jsx  # Navigation component
├── App.jsx             # Main app component
├── App.css             # Global styles
└── index.css           # Base styles
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: munimshahriar.shafin@gmail.com
- **Instagram**: [@munimshahriar91](https://www.instagram.com/munimshahriar91)
- **Twitter**: [@shahriar_m23610](https://x.com/shahriar_m23610)
- **GitHub**: [@Munim94s](https://github.com/Munim94s)

---

Built with ❤️ by Munim Shahriar
