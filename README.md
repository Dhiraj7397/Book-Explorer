# 📚 Book Explorer Web Application

A modern, responsive web application for exploring books, built with React, TypeScript, and React Router.

## 🚀 Features

- **🔐 Secure Authentication**: Protected routes ensure only logged-in users can access the library.
- **🔍 Dynamic Search**: Search for books by title or author with real-time filtering.
- **📖 Detailed Views**: Deep dive into any book with comprehensive descriptions and imagery.
- **✨ Premium UI**: Clean, glassmorphic design with smooth transitions and responsive layouts.
- **💾 Persistent Sessions**: "Remember Me" functionality using LocalStorage.

## 🛠️ Tech Stack

- **Framework**: React 18 (Functional Components + Hooks)
- **Language**: TypeScript
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Modern Custom Properties)

## 🔑 Credentials

To access the application, use the following mock credentials:

- **Username**: `user`
- **Password**: `pass123`

## 📦 Installation & Setup

1. **Clone or Extract** the project files.
2. **Navigate** to the project directory:
   ```bash
   cd book-explorer
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open the application** in your browser at the URL shown in the terminal (usually `http://localhost:5173`).

## 📁 Project Structure

```text
src/
 ├── components/       # Reusable UI components
 │     ├── BookCard.tsx
 │     ├── ProtectedRoute.tsx
 │     └── Navbar.tsx
 ├── pages/            # Page-level components
 │     ├── Login.tsx
 │     ├── BookList.tsx
 │     └── BookDetails.tsx
 ├── data/             # Mock data
 │     └── books.ts
 ├── types/            # TypeScript interfaces
 │     └── Book.ts
 ├── App.tsx           # Main routing & layout
 └── main.tsx          # Entry point
```
