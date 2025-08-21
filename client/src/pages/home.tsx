import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import StudyGuideForm from "@/components/study-guide-form";
import StudyGuidePreview from "@/components/study-guide-preview";
import SavedGuides from "@/components/saved-guides";
import { StudyGuide } from "@shared/schema";

export default function Home() {
  const [currentGuide, setCurrentGuide] = useState<StudyGuide | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGuideGenerated = (guide: StudyGuide) => {
    setCurrentGuide(guide);
    setIsGenerating(false);
  };

  const handleGenerationStart = () => {
    setIsGenerating(true);
    setCurrentGuide(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Generate Your Perfect
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent ml-3">
              Study Guide
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Transform any topic into a personalized, structured study guide tailored to your learning style and schedule.
          </p>
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <StudyGuideForm 
            onGuideGenerated={handleGuideGenerated}
          />
          <StudyGuidePreview 
            guide={currentGuide} 
            isGenerating={isGenerating}
          />
        </div>

        {/* Saved Guides Section */}
        <SavedGuides />
      </main>

      <Footer />
    </div>
  );
}
