import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface SavedAdvice {
  id: string;
  text: string;
  timestamp: string;
}

export default function Dashboard() {
  const [savedAdvice, setSavedAdvice] = useState<SavedAdvice[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedAdvice') || '[]');
    setSavedAdvice(saved);
  }, []);

  const removeAdvice = (id: string) => {
    const updated = savedAdvice.filter(advice => advice.id !== id);
    setSavedAdvice(updated);
    localStorage.setItem('savedAdvice', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Bookmark className="h-6 w-6 text-amber-700" />
            <h1 className="text-2xl font-bold text-slate-900">Saved Career Advice</h1>
          </div>

          {savedAdvice.length === 0 ? (
            <div className="text-center py-12">
              <Bookmark className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No saved advice yet</h3>
              <p className="text-slate-600 mb-6">
                Start a chat session and bookmark valuable career guidance to see it here.
              </p>
              <a
                href="/chat"
                className="inline-flex items-center px-4 py-2 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors shadow-sm"
              >
                Start Coaching Session
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {savedAdvice.map((advice) => (
                <div key={advice.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-slate-900 whitespace-pre-wrap mb-3">{advice.text}</p>
                      <div className="flex items-center text-sm text-slate-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {format(new Date(advice.timestamp), 'MMM d, yyyy at h:mm a')}
                      </div>
                    </div>
                    <button
                      onClick={() => removeAdvice(advice.id)}
                      className="ml-4 p-2 text-slate-400 hover:text-red-600 transition-colors"
                      aria-label="Remove saved advice"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}