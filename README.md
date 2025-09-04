# Sport News Website

A modern, responsive sports news website built with React, Tailwind CSS, and Framer Motion. This project implements a pixel-perfect design with smooth animations and micro-interactions.

## 🚀 Features

- **Modern Design**: Clean, professional layout with attention to detail
- **Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Performance Optimized**: Built with Vite for fast development and production builds
- **Accessible**: Follows web accessibility best practices
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## 🛠️ Technologies Used

- **React 19** - Modern React with latest features
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Vite** - Next generation frontend tooling
- **Lucide React** - Beautiful & consistent icon toolkit

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sport-news-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎨 Design Implementation

### Key Features Implemented:

1. **Header Navigation**
   - Clean navigation with active states
   - Integrated search functionality
   - Smooth hover animations

2. **Hero Section**
   - Bold typography with gradient effects
   - Dynamic basketball player image
   - Call-to-action button with micro-interactions

3. **Sidebar Content**
   - "Today" news section
   - Card-based layout for news items
   - Hover effects and transitions

4. **Animations & Interactions**
   - Page load animations with staggered timing
   - Hover effects on interactive elements
   - Smooth transitions between states
   - Micro-interactions for enhanced UX

## 🎯 Performance Optimizations

- Lazy loading for images
- Optimized bundle size with tree shaking
- Efficient re-renders with React best practices
- CSS-in-JS optimizations with Tailwind

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── HeroSection.jsx # Main hero content
│   ├── NewsCard.jsx    # News article cards
│   └── Sidebar.jsx     # Sidebar content
├── App.jsx             # Main application component
├── main.jsx           # Application entry point
├── index.css          # Global styles and Tailwind imports
└── App.css            # Component-specific styles
```

## 🚀 Deployment

This project can be deployed to any static hosting service:

- **Netlify**: Connect your repository for automatic deployments
- **Vercel**: Zero-configuration deployment
- **GitHub Pages**: Free hosting for public repositories
- **Bolt Hosting**: Integrated deployment solution

## 📝 Implementation Notes

### Design Fidelity
- Pixel-perfect implementation of the provided design
- Careful attention to typography, spacing, and color schemes
- Responsive adaptations that maintain design integrity

### Animation Strategy
- Entrance animations for page load
- Hover states for interactive elements
- Smooth transitions between different states
- Performance-optimized animations using Framer Motion

### Code Quality
- Clean, readable component structure
- Proper separation of concerns
- Reusable components with props
- Consistent naming conventions
- ESLint configuration for code quality

## 🎨 Customization

### Colors
The color palette can be customized in `tailwind.config.js`:
- Primary colors for branding
- Gray scale for text and backgrounds
- Accent colors for highlights

### Typography
Font families and sizes are configured in the Tailwind config and can be easily modified.

### Animations
Animation timings and effects can be adjusted in individual components using Framer Motion's configuration options.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using modern web technologies.