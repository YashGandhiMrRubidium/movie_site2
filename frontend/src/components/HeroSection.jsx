import React from 'react';
import { Play, ArrowRight, Heart, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const HeroSection = ({ content }) => {
  const imageUrl = content.backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${content.backdrop_path}` 
    : '/placeholder.jpg';

  const title = content.title || content.name;
  const date = content.release_date || content.first_air_date;

  return (
    <div className="h-hero relative -mt-4" style={{ marginTop: 0 }}>
      {/* Mobile Image */}
      <div className="relative size-full md:hidden">
        <img
          className="size-full rounded-md border bg-muted object-cover"
          src={imageUrl}
          alt={title}
          loading="eager"
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
        />
      </div>

      {/* Desktop Image */}
      <div className="relative size-full hidden md:block">
        <img
          className="size-full rounded-md border bg-muted object-cover"
          src={imageUrl.replace('w1280', 'w780')}
          alt={title}
          loading="eager"
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
        />
      </div>

      {/* Overlay */}
      <div className="overlay">
        {/* Action Buttons Top Right */}
        <div className="absolute right-4 top-4 md:right-6 md:top-6">
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="size-8 p-0">
              <Heart className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="size-8 p-0">
              <Plus className="size-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-3xl space-y-4 p-4 pb-8 text-center md:p-14">
          <Badge className="select-none">Trending Now</Badge>
          
          <h1 className="line-clamp-2 text-xl font-medium leading-tight tracking-tighter md:text-4xl">
            {title}
          </h1>
          
          <p className="line-clamp-3 text-sm text-muted-foreground md:text-lg">
            {content.overview}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <Button size="lg" className="h-11 rounded-md px-8">
              <Play className="mr-2 size-4" />
              Watch
            </Button>
            <Button variant="outline" size="lg" className="h-11 rounded-md px-8">
              Details
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
