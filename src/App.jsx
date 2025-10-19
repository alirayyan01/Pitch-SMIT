import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Sparkles, Download, Save, RefreshCw, Palette, UserRound } from 'lucide-react';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import { GoogleGenerativeAI } from "@google/generative-ai";


// ✅ Gemini AI Home Page
const Home = () => {
  const [lang, setLang] = useState('en');
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState({ ideaTitle: '', description: '' });
  const [generatedPitch, setGeneratedPitch] = useState(null);

  const text = {
    en: {
      subtitle: 'AI-Powered Startup Pitch Generator',
      ideaTitle: 'Startup Idea Title',
      description: 'Short Description',
      generate: 'Generate Pitch',
      generating: 'Generating...',
      save: 'Save Pitch',
      download: 'Download JSON',
      regenerate: 'Regenerate',
      disclaimer: 'AI-generated content is for ideation only - not final business or legal advice.',
      descPlaceholder: 'Describe your startup idea in 2-3 sentences...',
      back: 'Back',
    },
    ur: {
      subtitle: 'AI se Startup Pitch Banao',
      ideaTitle: 'Startup Idea ka Naam',
      description: 'Mukhtasar Tafseel',
      generate: 'Pitch Banao',
      generating: 'Ban raha hai...',
      save: 'Save Karo',
      download: 'JSON Download',
      regenerate: 'Dobara Banao',
      disclaimer: 'AI sirf madad ke liye hai, final faisla aapka apna hai.',
      descPlaceholder: 'Apne startup idea ko 2-3 jumlon mein explain karo...',
      back: 'Wapas',
    },
  };

  const t = text[lang];
  const genAI = new GoogleGenerativeAI("AIzaSyBx8tvjv7zW4hZVZC1M9DTD7KCuaU2Ew2U");

  const generatePitch = async () => {
    setStep("generating");
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = `
        Generate a startup pitch for idea: ${formData.ideaTitle}.
        Description: ${formData.description}.
        Return JSON with:
        {
          "name": "string",
          "tagline": "string",
          "elevator_pitch": "string",
          "problem": "string",
          "solution": "string",
          "uvp": "string",
          "logo_concept": "string"
        }
      `;
      const result = await model.generateContent(prompt);
      const response = await result.response.text();

      const jsonStart = response.indexOf('{');
      const jsonEnd = response.lastIndexOf('}') + 1;
      const cleanJSON = JSON.parse(response.substring(jsonStart, jsonEnd));

      setGeneratedPitch(cleanJSON);
      setStep("result");
    } catch (error) {
      console.error("AI Error:", error);
      alert("Something went wrong while generating pitch.");
      setStep("form");
    }
  };

  const handleGenerate = () => {
    if (formData.ideaTitle && formData.description) generatePitch();
    else alert('Please fill all required fields (*)');
  };

  const handleSave = () => {
    if (!generatedPitch) return;
    try {
      localStorage.setItem('pitchcraft:lastPitch', JSON.stringify(generatedPitch));
      alert('Pitch saved locally!');
    } catch {
      alert('Save failed.');
    }
  };

  const handleDownload = () => {
    if (!generatedPitch) return;
    const blob = new Blob([JSON.stringify(generatedPitch, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedPitch.name.replace(/\s+/g, '_')}_pitch.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const Section = ({ title, children }) => (
    <div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {step === 'form' && (
        <>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">{t.subtitle}</h2>
            <p className="text-gray-600 text-lg">
              Create professional startup pitches in seconds with AI
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.ideaTitle} *</label>
                <input
                  type="text"
                  value={formData.ideaTitle}
                  onChange={(e) => setFormData({ ...formData, ideaTitle: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="MentorMatch"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.description} *</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder={t.descPlaceholder}
                />
              </div>

              <button
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                type="button"
              >
                <Sparkles className="w-5 h-5" />
                {t.generate}
              </button>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">{t.disclaimer}</p>
            </div>
          </div>
        </>
      )}

      {step === 'generating' && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600 mb-6"></div>
          <p className="text-xl font-semibold text-gray-700">{t.generating}</p>
          <p className="text-gray-500 mt-2">Creating your perfect pitch...</p>
        </div>
      )}

      {step === 'result' && generatedPitch && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <button onClick={() => setStep('form')} className="text-gray-600 hover:text-gray-900 font-medium" type="button">
              ← {t.back}
            </button>
            <div className="flex gap-3">
              <button onClick={generatePitch} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50" type="button">
                <RefreshCw className="w-4 h-4" />
                {t.regenerate}
              </button>
              <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50" type="button">
                <Save className="w-4 h-4" />
                {t.save}
              </button>
              <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg" type="button">
                <Download className="w-4 h-4" />
                {t.download}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{generatedPitch.name}</h1>
            <p className="text-xl text-purple-600 font-medium mb-6">{generatedPitch.tagline}</p>

            <Section title="Elevator Pitch">
              <p className="text-gray-700 leading-relaxed">{generatedPitch.elevator_pitch}</p>
            </Section>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <Section title="Problem">
                <p className="text-gray-700 whitespace-pre-line">{generatedPitch.problem}</p>
              </Section>
              <Section title="Solution">
                <p className="text-gray-700 whitespace-pre-line">{generatedPitch.solution}</p>
              </Section>
            </div>

            <Section title="Unique Value Proposition">
              <p className="text-gray-700 font-medium mt-2">{generatedPitch.uvp}</p>
            </Section>

            <Section title="Logo Concept">
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg">
                <Palette className="w-8 h-8 text-purple-600" />
                <p className="text-gray-700 text-sm">{generatedPitch.logo_concept}</p>
              </div>
            </Section>
          </div>
        </div>
      )}
    </div>
  );
};


// ✅ Main App Component with Protected Routes
export default function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Gemini Ai
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/signup')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-md hover:scale-[1.02] transition-transform"
            >
              <UserRound className="w-4 h-4" />
              Login / Signup
            </button>
          </div>
        </div>
      </header>

      {/* Routes */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
    </div>
  );
}
