import React from 'react';
import { Play, Info, Heart, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const TVCard = ({ item }) => {
  const posterUrl = item.poster_path 
    ? `https://image.tmdb.org/t/p/w342${item.poster_path}` 
    : '/placeholder.jpg';

  const title = item.name;
  const year = item.first_air_date;
  const rating = item.vote_average?.toFixed(1) || '0.0';

  return (
    <div className="group relative w-full">
      <a className="w-full" href={`/tv/${item.id}`}>
        <div className="relative aspect-poster">
          <div className="relative size-full">
            <img
              className="size-full rounded-md border bg-muted object-cover"
              src={posterUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              style={{ objectFit: 'cover', width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            />
          </div>

          {/* Hover Overlay */}
          <div className="overlay">
            <div className="p-2 md:p-6">
              <Badge className="flex items-center gap-1 mb-2">
                {rating}
              </Badge>
              <h2 className="line-clamp-1 text-sm font-medium md:text-lg">{title}</h2>
              <p className="line-clamp-3 text-xs text-muted-foreground md:text-base">{year}</p>
            </div>
          </div>
        </div>
      </a>

      {/* Center Action Buttons */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="pointer-events-auto -translate-y-2 opacity-100 transition-all duration-200 ease-out md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:-translate-y-1">
          <div className="flex items-center gap-2">
            <a
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 px-3 rounded-full bg-white/15 text-white backdrop-blur-md border border-white/10 shadow-sm hover:bg-white/25 hover:-translate-y-0.5 hover:shadow-md hover:ring-1 hover:ring-white/20 active:translate-y-0 active:scale-95 transition-all duration-200 ease-out"
              href={`/watch/tv/${item.id}`}
            >
              <span className="inline-flex items-center gap-1">
                <Play className="size-4" />
                Watch
              </span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:text-accent-foreground h-9 px-3 rounded-full bg-white/10 text-white border-white/10 backdrop-blur-md shadow-sm hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-md hover:ring-1 hover:ring-white/20 active:translate-y-0 active:scale-95 transition-all duration-200 ease-out"
              href={`/tv/${item.id}`}
            >
              <Info className="size-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Top Right Action Buttons */}
      <div className="flex gap-2 absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
        <Button variant="outline" size="icon" className="size-8 p-0">
          <Heart className="size-4" />
        </Button>
        <Button variant="outline" size="icon" className="size-8 p-0">
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
};

export default TVCard;
