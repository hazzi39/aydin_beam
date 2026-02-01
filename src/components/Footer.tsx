import { Beaker, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const interactiveClasses = "transition-transform duration-200 ease-in-out hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md";

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Beaker className="h-5 w-5 text-primary" />
          <span className="font-semibold">AydinBeam</span>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} AydinBeam. All Rights Reserved. Melbourne, Australia.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={`text-muted-foreground hover:text-primary ${interactiveClasses}`}>
            <Instagram className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`text-muted-foreground hover:text-primary ${interactiveClasses}`}>
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
