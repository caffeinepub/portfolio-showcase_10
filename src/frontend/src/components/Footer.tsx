import { useNavigate } from '@tanstack/react-router';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';

export default function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'photography-portfolio');

  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Contact Info</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@portfolio.com" className="hover:text-foreground transition-colors">
                  hello@portfolio.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-foreground transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>New York, NY</span>
              </div>
              <div className="flex space-x-4 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  <SiInstagram className="h-5 w-5" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  <SiFacebook className="h-5 w-5" />
                </a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  <SiX className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* About Me and Team */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">About Me & Team</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Professional photographer specializing in weddings, portraits, and architectural photography. 
              Capturing moments that tell your story.
            </p>
            <button
              onClick={() => navigate({ to: '/about' })}
              className="text-sm font-medium text-foreground hover:underline"
            >
              Learn More →
            </button>
          </div>

          {/* Gears Review */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Gears Review</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Discover the photography equipment and gear I use to create stunning images. 
              Honest reviews and recommendations.
            </p>
            <button
              onClick={() => navigate({ to: '/gears-review' })}
              className="text-sm font-medium text-foreground hover:underline"
            >
              View Gear Reviews →
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            © {currentYear} Portfolio Showcase. Built with{' '}
            <Heart className="h-4 w-4 text-red-500 fill-red-500" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
