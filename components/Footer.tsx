import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-200 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">True core</h3>
            <p className="text-xs text-slate-500 font-medium tracking-widest uppercase mt-1">Premium Secondhand Books</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
             <div className="flex space-x-8 mb-4">
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:support@ntust-books.com" className="text-slate-400 hover:text-slate-900 transition-colors">
                <span className="sr-only">Email</span>
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} True Core. Designed for NTUST Students.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;