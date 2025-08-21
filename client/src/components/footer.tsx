import { Wand2 } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Wand2 className="text-white" size={16} />
              </div>
              <span className="text-xl font-bold text-charcoal">Study Genie</span>
            </div>
            <p className="text-gray-600 text-sm">
              Transform your learning with AI-powered study guides tailored to your needs.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Features</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">API</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Status</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Connect</h4>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all duration-200">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all duration-200">
                <FaLinkedin size={14} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all duration-200">
                <FaGithub size={14} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2024 Study Genie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
