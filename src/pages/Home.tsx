import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, GraduationCap, Layout, ShieldCheck, Zap } from 'lucide-react';
import { resources, categories } from '@/data/resources';
import { ResourceCard } from '@/components/ResourceCard';
import { motion } from 'framer-motion';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/resources?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredResources = resources.filter(r => r.featured).slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070')] bg-cover bg-center opacity-10"></div>
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Empowering Excellence through <span className="text-primary">Competency</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Access the world's most comprehensive library of Competency-Based Education (CBE) resources, frameworks, and assessment tools.
            </p>

            <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative mb-12">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search resources (e.g., 'assessment design', 'mapping')..."
                className="pl-12 h-14 bg-white text-black text-lg rounded-full shadow-2xl focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 rounded-full px-6">
                Search
              </Button>
            </form>

            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
              <span className="text-slate-400 self-center">Popular Topics:</span>
              {categories.slice(0, 4).map((cat) => (
                <button
                  key={cat}
                  onClick={() => navigate(`/resources?category=${cat}`)}
                  className="px-4 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Layout className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Curriculum</h3>
              <p className="text-sm text-muted-foreground">Comprehensive frameworks for CBE course design and implementation.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Assessment</h3>
              <p className="text-sm text-muted-foreground">Validated tools for measuring student mastery across disciplines.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pedagogy</h3>
              <p className="text-sm text-muted-foreground">Teaching strategies focused on student-centered, self-paced learning.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Policy</h3>
              <p className="text-sm text-muted-foreground">Regulatory guidelines and accreditation standards for CBE programs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Resources</h2>
              <p className="text-muted-foreground">Our most popular and highly-rated CBE materials.</p>
            </div>
            <Button variant="outline" onClick={() => navigate('/resources')} className="hidden md:flex">
              Browse All Resources
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredResources.map((resource) => (
              <motion.div key={resource.id} variants={item}>
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center md:hidden">
            <Button variant="outline" className="w-full" onClick={() => navigate('/resources')}>
              Browse All Resources
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Subscribe to our newsletter to receive the latest CBE research, tools, and best practices directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground text-primary h-12"
            />
            <Button variant="secondary" className="h-12 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
