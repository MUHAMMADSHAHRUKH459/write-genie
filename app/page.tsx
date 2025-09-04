'use client';

import { useState } from 'react';
import { Sparkles, Copy, CheckCircle } from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function Home() {
  const [platform, setPlatform] = useState('instagram');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic or keywords');
      return;
    }

    setIsLoading(true);
    setError('');
    setDescription('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          platform,
          topic: topic.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate content');
      }

      setDescription(data.description);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (description) {
      await navigator.clipboard.writeText(description);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const platformColors = {
    instagram: 'from-pink-500 to-orange-500',
    linkedin: 'from-blue-600 to-blue-800',
    facebook: 'from-blue-500 to-indigo-600'
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 genie-gradient rounded-2xl shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Write Genie
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Generate engaging social media content for Instagram, LinkedIn, and Facebook using AI
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="genie-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create Your Post</h2>
            
            {/* Platform Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Platform
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['instagram', 'linkedin', 'facebook'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      platform === p
                        ? `bg-gradient-to-r ${platformColors[p as keyof typeof platformColors]} text-white shadow-lg transform scale-105`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Topic or Keywords
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter your topic, keywords, or main idea..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200 resize-none"
                rows={4}
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full genie-gradient text-white font-medium py-4 px-6 rounded-xl hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <LoadingSpinner />
                  <span>Generating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Content</span>
                </div>
              )}
            </button>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
                {error}
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="genie-card rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Generated Content</h2>
              {description && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-4 py-2 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition-colors duration-200"
                >
                  {copied ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              )}
            </div>

            <div className="min-h-[300px]">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <LoadingSpinner />
                    <p className="mt-4 text-gray-500">Creating your perfect post...</p>
                  </div>
                </div>
              ) : description ? (
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {description}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>Your generated content will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="genie-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold">IG</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Instagram</h3>
            <p className="text-sm text-gray-600">Trendy, visual-focused content with hashtags and emojis</p>
          </div>
          
          <div className="genie-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold">LI</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">LinkedIn</h3>
            <p className="text-sm text-gray-600">Professional, engaging content for business networking</p>
          </div>
          
          <div className="genie-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold">FB</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Facebook</h3>
            <p className="text-sm text-gray-600">Friendly, conversational posts for personal connections</p>
          </div>
        </div>
      </div>
    </div>
  );
}