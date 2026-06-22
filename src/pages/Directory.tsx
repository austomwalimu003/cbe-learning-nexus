import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { resources, categories, formats, ResourceCategory, ResourceFormat } from '@/data/resources';
import { ResourceCard } from '@/components/ResourceCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { motion, AnimatePresence } from 'framer-motion';

export const Directory = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const searchFilter = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || '';
  const formatFilter = searchParams.get('format') || '';
  const sortBy = searchParams.get('sort') || 'newest';

  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesSearch = resource.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          resource.tags.some(tag => tag.toLowerCase().includes(searchFilter.toLowerCase()));
      
      const matchesCategory = categoryFilter ? resource.category === categoryFilter : true;
      const matchesFormat = formatFilter ? resource.format === formatFilter : true;
      
      return matchesSearch && matchesCategory && matchesFormat;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      if (sortBy === 'oldest') return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [searchFilter, categoryFilter, formatFilter, sortBy]);

  const updateFilters = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const activeFiltersCount = (categoryFilter ? 1 : 0) + (formatFilter ? 1 : 0);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex flex-col gap-8">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Resource Directory</h1>
            <p className="text-muted-foreground">Discover tools, guides, and frameworks for CBE implementation.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative flex-grow md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
                className="pl-9"
                value={searchFilter}
                onChange={(e) => updateFilters('search', e.target.value)}
              />
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filter Resources</SheetTitle>
                  <SheetDescription>Narrow down your search results.</SheetDescription>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <FilterSection
                    title="Categories"
                    items={categories}
                    selected={categoryFilter}
                    onSelect={(val) => updateFilters('category', val)}
                  />
                  <FilterSection
                    title="Format"
                    items={formats}
                    selected={formatFilter}
                    onSelect={(val) => updateFilters('format', val)}
                  />
                  <Button variant="outline" className="w-full" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
            <div className="space-y-6">
              <FilterSection
                title="Categories"
                items={categories}
                selected={categoryFilter}
                onSelect={(val) => updateFilters('category', val)}
              />
              <DropdownMenuSeparator />
              <FilterSection
                title="Format"
                items={formats}
                selected={formatFilter}
                onSelect={(val) => updateFilters('format', val)}
              />
              {activeFiltersCount > 0 && (
                <Button variant="ghost" className="w-full text-primary h-8 p-0 justify-start" onClick={clearFilters}>
                  <X className="h-4 w-4 mr-2" />
                  Clear all filters
                </Button>
              )}
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-grow">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 bg-muted/30 p-2 rounded-lg border">
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Sort by: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem onClick={() => updateFilters('sort', 'newest')}>Newest First</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateFilters('sort', 'oldest')}>Oldest First</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateFilters('sort', 'alphabetical')}>Alphabetical (A-Z)</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <div className="hidden sm:flex h-4 w-px bg-border mx-1" />

                <div className="hidden sm:flex items-center gap-1">
                  <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode('grid')}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="text-sm text-muted-foreground font-medium">
                Showing {filteredResources.length} resources
              </div>
            </div>

            {/* Results Grid/List */}
            {filteredResources.length > 0 ? (
              <div className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
                : "flex flex-col gap-4"
              }>
                <AnimatePresence mode="popLayout">
                  {filteredResources.map((resource) => (
                    <motion.div
                      key={resource.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ResourceCard resource={resource} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-xl">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No resources found</h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  We couldn't find any resources matching your search criteria. Try adjusting your filters or search query.
                </p>
                <Button variant="outline" className="mt-6" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

interface FilterSectionProps {
  title: string;
  items: string[];
  selected: string;
  onSelect: (val: string) => void;
}

const FilterSection = ({ title, items, selected, onSelect }: FilterSectionProps) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground/70">{title}</h3>
      <div className="flex flex-col gap-1">
        <button
          onClick={() => onSelect('')}
          className={`text-sm text-left px-2 py-1.5 rounded-md transition-colors ${
            !selected ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-accent text-muted-foreground'
          }`}
        >
          All {title}
        </button>
        {items.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`text-sm text-left px-2 py-1.5 rounded-md transition-colors ${
              selected === item ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-accent text-muted-foreground'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};
