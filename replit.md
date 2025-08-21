# Study Guide Generator

## Overview

A full-stack web application that generates personalized AI-powered study guides. Users can input a topic, duration, difficulty level, and preferences for additional content like quizzes and flashcards. The system uses OpenAI's API to generate structured study content and provides a modern, responsive interface for creating and managing study guides.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration for development and production
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom theme variables and Inter font
- **State Management**: TanStack Query (React Query) for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Management**: React Hook Form with Zod validation resolvers

### Backend Architecture  
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for CRUD operations on study guides
- **Request Handling**: Express middleware for JSON parsing, logging, and error handling
- **Development Server**: Custom Vite integration for hot module replacement

### Data Storage Solutions
- **Database**: MongoDB Atlas cloud database for permanent storage
- **ODM**: Mongoose for MongoDB object modeling and schema validation
- **Fallback Storage**: In-memory storage when MongoDB is unavailable
- **Connection**: MongoDB Atlas serverless cluster with automatic failover
- **Schema Management**: Mongoose schema definitions for type safety

### Authentication and Authorization
- **Current State**: No authentication implemented yet (architecture supports future implementation)
- **Future Plans**: Can be extended with JWT or session-based authentication

### External Dependencies

#### AI Integration
- **Google Gemini API**: Advanced AI integration with multiple model fallbacks (Gemini-2.0-flash-exp, Gemini-1.5-pro, Gemini-1.5-flash)
- **Content Types**: Comprehensive sections, interactive quizzes, flashcards, timelines, and summaries
- **Response Format**: JSON-structured study content with strict schema validation and error handling
- **Fallback System**: Intelligent content generation when Gemini API limits are exceeded

#### Database Services
- **MongoDB Atlas**: Cloud-hosted MongoDB with automatic scaling and backups
- **Connection Pooling**: Built-in connection management with automatic reconnection

#### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit environment
- **Error Handling**: Runtime error overlay for development
- **Code Mapping**: Cartographer plugin for enhanced debugging

#### UI and Styling
- **Component Library**: Comprehensive Radix UI component set
- **Icons**: Lucide React for consistent iconography  
- **Animations**: Class-variance-authority for component variants
- **Typography**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono)

#### Build and Deployment
- **Bundling**: ESBuild for server-side code bundling
- **Asset Processing**: Vite for client-side asset optimization
- **TypeScript**: Strict mode configuration with path mapping
- **PostCSS**: Autoprefixer for CSS vendor prefixes