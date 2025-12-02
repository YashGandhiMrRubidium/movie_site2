import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import MovieCard from './MovieCard';

const MovieCarousel = ({ title, items, type = 'movie', exploreLink }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(totalPages - 1, prev + 1));
  };

  return (
    <div className="relative" role="region" aria-roledescription="carousel">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-4 md:justify-start">
        <h2 className="font-medium md:text-lg">{title}</h2>
        {exploreLink && (
          <a
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3"
            href={exploreLink}
          >
            Explore more
          </a>
        )}

        {/* Desktop Navigation */}
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <p className="mr-4 text-xs text-muted-foreground">
            <span className="font-bold text-foreground">{currentIndex + 1}</span>
            <span> / </span>
            <span>{totalPages}</span>
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-9 rounded-md px-3"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            <ArrowLeft className="size-3" />
            <span className="sr-only">Previous</span>
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-9 rounded-md px-3"
            onClick={handleNext}
            disabled={currentIndex === totalPages - 1}
          >
            <ArrowRight className="size-3" />
            <span className="sr-only">Next</span>
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden">
        <div 
          className="flex -ml-4" 
          style={{ 
            transform: `translate3d(-${currentIndex * 100}%, 0px, 0px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          {items.map((item) => (
            <div 
              key={item.id} 
              role="group" 
              aria-roledescription="slide" 
              className="min-w-0 shrink-0 grow-0 pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <MovieCard item={item} type={type} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCarousel;
