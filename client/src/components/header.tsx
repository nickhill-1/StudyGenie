import { Wand2, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Wand2 className="text-white text-lg" size={20} />
            </div>
            <h1 className="text-2xl font-bold text-charcoal">Study Genie</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-charcoal hover:text-primary transition-colors duration-200">Dashboard</a>
            <a href="#" className="text-charcoal hover:text-primary transition-colors duration-200">My Guides</a>
            <a href="#" className="text-charcoal hover:text-primary transition-colors duration-200">Settings</a>
            <Button 
              className="bg-primary text-white hover:bg-blue-600 transition-colors duration-200"
              data-testid="button-profile"
            >
              <User className="mr-2" size={16} />
              Profile
            </Button>
          </nav>
          <button className="md:hidden text-charcoal" data-testid="button-menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
