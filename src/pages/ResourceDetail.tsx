import { useParams, Link, useNavigate } from 'react-router-dom';
import { resources } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import {
  ArrowLeft,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Play,
  Tag,
  BookOpen,
  Clock,
  Share2,
} from 'lucide-react';
import { ResourceCard } from '@/components/ResourceCard';

export const ResourceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <FileText className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold mb-3">Resource Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The resource you're looking for doesn't exist or may have been removed.
          </p>
          <Button onClick={() => navigate('/resources')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Directory
          </Button>
        </div>
      </div>
    );
  }

  const relatedResources = resources
    .filter((r) => r.id !== resource.id && r.category === resource.category)
    .slice(0, 3);

  // If not enough in same category, fill with other resources
  if (relatedResources.length < 3) {
    const others = resources
      .filter((r) => r.id !== resource.id && r.category !== resource.category)
      .slice(0, 3 - relatedResources.length);
    relatedResources.push(...others);
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF':
        return <FileText className="h-5 w-5" />;
      case 'Video':
        return <Play className="h-5 w-5" />;
      default:
        return <ExternalLink className="h-5 w-5" />;
    }
  };

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Intermediate':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Advanced':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/resources" className="text-muted-foreground hover:text-primary transition-colors">
              Resources
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {resource.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Back Button */}
            <Button variant="ghost" size="sm" onClick={() => navigate('/resources')} className="-ml-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Resources
            </Button>

            {/* Hero Image */}
            <div className="relative rounded-xl overflow-hidden aspect-video shadow-lg">
              <img
                src={resource.thumbnailUrl}
                alt={resource.title}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <Badge className="bg-white/90 text-black hover:bg-white/90">
                  {getFormatIcon(resource.format)}
                  <span className="ml-1.5">{resource.format}</span>
                </Badge>
              </div>
            </div>

            {/* Title & Meta */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="text-xs uppercase tracking-wider">
                  {resource.category}
                </Badge>
                <Badge className={getDifficultyColor(resource.difficulty)}>
                  {resource.difficulty}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 mr-1.5" />
                  {new Date(resource.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {resource.title}
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {resource.description}
              </p>
            </div>

            <Separator />

            {/* Extended Description */}
            <div className="prose prose-slate max-w-none">
              <h2 className="text-xl font-semibold mb-3">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                This resource provides comprehensive guidance on {resource.title.toLowerCase()}.
                Designed for {resource.difficulty.toLowerCase()}-level practitioners, it covers
                essential concepts and practical applications within the {resource.category} domain
                of Competency-Based Education.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Whether you are an educator looking to refine your approach, an administrator
                implementing institutional change, or a policy maker shaping frameworks, this
                material offers actionable insights grounded in research and real-world experience.
              </p>

              <h2 className="text-xl font-semibold mb-3 mt-8">Key Takeaways</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  Understand the core principles and frameworks behind {resource.category.toLowerCase()} in CBE
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  Apply practical strategies suitable for {resource.difficulty.toLowerCase()}-level implementation
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  Access templates, examples, and tools to accelerate your work
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  Learn from case studies and best practices in the field
                </li>
              </ul>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Tag className="h-4 w-4 text-muted-foreground" />
                Tags
              </div>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <Card className="sticky top-20 shadow-md">
              <CardContent className="p-6 space-y-5">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Access this Resource</h3>
                  <p className="text-sm text-muted-foreground">
                    Get instant access to this {resource.format.toLowerCase()} resource.
                  </p>
                </div>

                <Button className="w-full h-11" size="lg">
                  <Download className="h-4 w-4 mr-2" />
                  {resource.format === 'Video' ? 'Watch Now' : resource.format === 'Link' ? 'Visit Resource' : 'Download'}
                </Button>

                <Button variant="outline" className="w-full" size="lg">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>

                <Separator />

                {/* Resource Metadata */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Details
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Category
                      </span>
                      <span className="font-medium">{resource.category}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <FileText className="h-4 w-4 mr-2" />
                        Format
                      </span>
                      <span className="font-medium">{resource.format}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        Level
                      </span>
                      <span className="font-medium">{resource.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        Published
                      </span>
                      <span className="font-medium">
                        {new Date(resource.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Resources */}
        {relatedResources.length > 0 && (
          <div className="mt-16">
            <Separator className="mb-10" />
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Related Resources</h2>
                <p className="text-muted-foreground mt-1">
                  Explore more materials in {resource.category}
                </p>
              </div>
              <Button variant="outline" asChild className="hidden md:flex">
                <Link to="/resources">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedResources.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
