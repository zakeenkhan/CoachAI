import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, TrendingUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Discover Your Purpose &<br />
              <span className="text-amber-700">Build Your Dream Career</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              AI-powered coaching to help you find clarity and take action towards your professional goals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/chat"
                className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold rounded-lg shadow-md hover:bg-amber-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              
              <Link
                to="/dashboard"
                className="inline-flex items-center px-8 py-4 bg-white text-slate-700 font-semibold rounded-lg border border-slate-300 hover:bg-amber-50 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Our AI-powered platform provides personalized career guidance tailored to your unique goals and aspirations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Target className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Share Your Goals</h3>
                <p className="text-slate-600">
                  Tell us about your career aspirations, skills you want to develop, or industries you're interested in.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Users className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Get AI Guidance</h3>
                <p className="text-slate-600">
                  Our AI analyzes your input and provides personalized career coaching advice and actionable steps.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <TrendingUp className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Take Action</h3>
                <p className="text-slate-600">
                  Follow the recommended learning resources, action steps, and career path suggestions to achieve your goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Career?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join thousands of professionals who have found clarity and direction with our AI career coach.
            </p>
            <Link
              to="/chat"
              className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
            >
              Start Coaching Session
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}