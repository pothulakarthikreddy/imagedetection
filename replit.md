# Replit Project Guide

## Overview

This is a full-stack image forgery detection application built with React + TypeScript on the frontend and Express.js on the backend. The application allows users to upload images for analysis to detect potential digital forgeries using computer vision techniques. It features a modern UI built with shadcn/ui components and TailwindCSS, with a mock backend that simulates image analysis results.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built as a single-page application using React with TypeScript, following a component-based architecture:

- **Framework**: React 18 with functional components and hooks
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and local React state for UI state
- **Styling**: TailwindCSS with shadcn/ui component library for consistent design system
- **Build Tool**: Vite for fast development and optimized production builds
- **Form Handling**: React Hook Form with Zod validation

The frontend follows a clean separation of concerns with:
- `/pages` for route components
- `/components` for reusable UI components
- `/hooks` for custom React hooks
- `/lib` for utility functions and configurations

### Backend Architecture

The backend uses Express.js with TypeScript in a RESTful API pattern:

- **Framework**: Express.js with TypeScript for type safety
- **File Upload**: Multer middleware for handling multipart/form-data image uploads
- **Development**: Hot reloading with tsx for development server
- **Production**: ESBuild for server-side bundling

The backend implements a mock image forgery detection service that simulates processing time and returns random analysis results for demonstration purposes.

### Database Design

The application includes Drizzle ORM configuration for PostgreSQL:

- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured but not actively used in current implementation)
- **Migrations**: Drizzle Kit for database schema management
- **Schema**: Basic user table structure defined in shared schema

### Authentication & Session Management

The application includes infrastructure for session-based authentication:

- **Session Store**: PostgreSQL session store using connect-pg-simple
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development

### API Design

The main API endpoint follows REST conventions:

- **POST /detect-forgery**: Accepts multipart form data with image files, returns analysis results
- **File Validation**: Restricts uploads to image files only with size limits
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Development Environment

The application is configured for Replit deployment with:

- **Vite Integration**: Custom Vite setup with middleware mode for development
- **Hot Module Replacement**: Full HMR support for React components
- **Static File Serving**: Production-ready static file serving
- **Development Logging**: Request/response logging for API debugging

### Security Considerations

- File upload restrictions (image files only, size limits)
- Input validation and sanitization
- CORS handling for cross-origin requests
- Secure session configuration

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with hooks and functional components
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application
- **Vite**: Build tool and development server

### UI and Styling
- **shadcn/ui**: Pre-built accessible React components
- **Radix UI**: Unstyled, accessible UI primitives
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **TanStack Query**: Server state management and caching
- **Drizzle ORM**: Type-safe SQL ORM for PostgreSQL
- **Zod**: Runtime type validation and schema definition

### File Processing
- **Multer**: Express middleware for handling multipart/form-data uploads

### Database
- **PostgreSQL**: Primary database (via Neon serverless)
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Development Tools
- **tsx**: TypeScript execution engine for development
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling integration