import { useQuery } from "@tanstack/react-query";
import { MoreVertical, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudyGuide } from "@shared/schema";

export default function SavedGuides() {
  const { data: guides = [], isLoading } = useQuery<StudyGuide[]>({
    queryKey: ["/api/study-guides"],
  });

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return "Unknown date";
    const d = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - d.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "1 day ago";
    if (diffDays <= 7) return `${diffDays} days ago`;
    if (diffDays <= 14) return "1 week ago";
    if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return "Over a month ago";
  };

  if (isLoading) {
    return (
      <section className="mt-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-charcoal">Recent Study Guides</h3>
          <a href="#" className="text-primary hover:text-blue-600 font-medium">View All</a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-4 w-2/3"></div>
              <div className="flex space-x-2 mb-4">
                <div className="h-3 bg-gray-200 rounded w-12"></div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="flex space-x-2">
                <div className="h-8 bg-gray-200 rounded flex-1"></div>
                <div className="h-8 w-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-charcoal">Recent Study Guides</h3>
        <a href="#" className="text-primary hover:text-blue-600 font-medium">View All</a>
      </div>

      {guides.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-md">
          <h4 className="text-lg font-semibold text-charcoal mb-2">No Study Guides Yet</h4>
          <p className="text-gray-600">Generate your first study guide to get started!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.slice(0, 6).map((guide) => (
            <div key={guide.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6" data-testid={`card-guide-${guide.id}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-charcoal mb-1" data-testid={`text-guide-title-${guide.id}`}>
                    {guide.title}
                  </h4>
                  <p className="text-sm text-gray-600" data-testid={`text-guide-date-${guide.id}`}>
                    Created {formatDate(guide.createdAt)}
                  </p>
                </div>
                <Button variant="ghost" size="icon" data-testid={`button-menu-${guide.id}`}>
                  <MoreVertical size={16} />
                </Button>
              </div>
              <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                <span data-testid={`text-guide-duration-${guide.id}`}>{guide.duration}</span>
                <span data-testid={`text-guide-difficulty-${guide.id}`}>{guide.difficulty}</span>
                <span className="text-green-600">Ready to study</span>
              </div>
              <div className="flex space-x-2">
                <Button className="flex-1 bg-primary text-white text-sm hover:bg-blue-600" data-testid={`button-continue-${guide.id}`}>
                  Continue Study
                </Button>
                <Button variant="outline" size="icon" data-testid={`button-share-${guide.id}`}>
                  <Share size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
