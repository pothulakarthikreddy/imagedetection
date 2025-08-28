# Image Detection & Forgery Analysis Platform

A comprehensive, enterprise-grade Image Forgery Detection platform built with React + TypeScript on the frontend and Express.js on the backend. This application provides professional forensic analysis capabilities with advanced image comparison tools, AI-powered explanations, and interactive visualization features.

## 🚀 Features

- **Advanced Image Upload**: Drag-and-drop interface with validation and preview
- **Image Comparison Tools**: Side-by-side and overlay comparison modes with zoom controls
- **Interactive Visualizations**: Tabbed analysis interface with confidence meters, progress bars, and risk assessments
- **AI-Powered Explanations**: Intelligent explanations with interactive Q&A capabilities
- **Analysis History**: Session management and export/import capabilities
- **Professional Reporting**: Comprehensive forensic analysis reports

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for fast development and optimized builds
- **TailwindCSS** with shadcn/ui component library
- **React Query** (TanStack Query) for server state management
- **React Hook Form** with Zod validation
- **Wouter** for lightweight client-side routing

### Backend
- **Express.js** with TypeScript
- **Multer** for file upload handling
- **Anthropic Claude Sonnet 4** API integration
- **Drizzle ORM** with PostgreSQL support
- **Express Sessions** with PostgreSQL store

### Development & Build Tools
- **tsx** for TypeScript execution in development
- **ESBuild** for server-side bundling
- **PostCSS** with Autoprefixer
- **Drizzle Kit** for database schema management

## 📋 Prerequisites

- Node.js 20 or higher
- npm or yarn
- PostgreSQL database (optional - uses in-memory storage for development)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/pothulakarthikreddy/imagedetection.git
cd imagedetection
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup (Optional)
Create a `.env` file in the root directory:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/imagedetection
PORT=5000
NODE_ENV=development
```

### 4. Run the Application
```bash
# Development mode (recommended)
npm run dev

# Production build
npm run build
npm start
```

### 5. Access the Application
Open your browser and navigate to: `http://localhost:5000`

## 🏗 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API route definitions
│   ├── ai-service.ts      # AI integration service
│   └── storage.ts         # Database abstraction layer
├── shared/                # Shared types and schemas
└── dist/                  # Production build output
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Push database schema changes

## 🎯 API Endpoints

### Image Analysis
```http
POST /detect-forgery
Content-Type: multipart/form-data

# Upload single or multiple images for forgery detection
```

### AI Explanations
```http
POST /api/ai-explanation
Content-Type: application/json

# Get AI-powered explanations for analysis results
```

### Interactive Chat
```http
POST /api/ai-chat
Content-Type: application/json

# Interactive Q&A about forensic analysis
```

## 🧪 Development

### Hot Reloading
The development server supports full hot module replacement for both frontend and backend:
- Frontend changes reflect instantly in the browser
- Backend API changes automatically restart the server
- TypeScript compilation happens in real-time

### Database Development
The application includes fallback to in-memory storage for development, so no database setup is required to get started.

## 🚀 Deployment

### Production Build
```bash
npm run build
```

This creates:
- Optimized React bundle in `dist/public/`
- Server bundle in `dist/index.js`

### Environment Variables
Set these in your production environment:
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Set to "production"

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/) component library
- Powered by [Anthropic Claude](https://www.anthropic.com/) for AI features
- Icons by [Lucide](https://lucide.dev/)

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**Made with ❤️ by [Pothula Karthik Reddy](https://github.com/pothulakarthikreddy)**
