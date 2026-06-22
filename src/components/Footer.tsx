import { BookOpen, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold tracking-tight text-primary">CBE Resource Center</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Empowering educators and institutions with the tools and knowledge to implement successful Competency-Based Education models.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Resources</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/resources?category=Assessment" className="text-sm text-muted-foreground hover:text-primary">Assessments</Link></li>
              <li><Link to="/resources?category=Curriculum" className="text-sm text-muted-foreground hover:text-primary">Curriculum Design</Link></li>
              <li><Link to="/resources?category=Pedagogy" className="text-sm text-muted-foreground hover:text-primary">Pedagogy</Link></li>
              <li><Link to="/resources?category=Policy" className="text-sm text-muted-foreground hover:text-primary">Policy Guidelines</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} CBE Resource Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
