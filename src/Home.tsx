import React from "react";
import { Link } from "react-router-dom";

type HomeProps = {
    children?: React.ReactNode;
};

const Home: React.FC<HomeProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">PatternsLB9</h1>

        <nav className="flex items-center gap-3">
          <Link to="/" className="text-sm text-slate-600 hover:text-slate-900">Home</Link>
          <Link to="/users" className="text-sm text-slate-600 hover:text-slate-900">Users</Link>
          <Link to="/admins" className="text-sm text-slate-600 hover:text-slate-900">Admins</Link>
          <Link to="/super-admins" className="text-sm text-slate-600 hover:text-slate-900">Super Admins</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {children}
      </main>
    </div>
  );
};

export default Home;