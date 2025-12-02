import React from 'react';
import { Cat, Gamepad2, Bug } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="relative mt-5 border-t bg-background">
      <div className="container flex flex-col lg:flex-row">
        {/* Logo Section */}
        <div className="px-2 py-8 pt-12 text-muted-foreground md:p-12">
          <Cat className="size-8" />
        </div>

        {/* Links Section */}
        <div className="flex-1 p-12 px-2 py-8 md:p-12">
          {/* Desktop Links Grid */}
          <div className="mb-24 hidden md:flex">
            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">Movies</li>
              <li className="mb-2 text-sm"><a href="/movie/discover">Discover</a></li>
              <li className="mb-2 text-sm"><a href="/movie/popular">Popular</a></li>
              <li className="mb-2 text-sm"><a href="/movie/now-playing">Now Playing</a></li>
              <li className="mb-2 text-sm"><a href="/movie/upcoming">Upcoming</a></li>
              <li className="mb-2 text-sm"><a href="/movie/top-rated">Top Rated</a></li>
            </ul>

            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">Shows</li>
              <li className="mb-2 text-sm"><a href="/tv/discover">Discover</a></li>
              <li className="mb-2 text-sm"><a href="/tv/discover?with_genres=16">Anime</a></li>
              <li className="mb-2 text-sm"><a href="/tv/popular">Popular</a></li>
              <li className="mb-2 text-sm"><a href="/tv/airing-today">Airing Today</a></li>
              <li className="mb-2 text-sm"><a href="/tv/on-the-air">On The Air</a></li>
              <li className="mb-2 text-sm"><a href="/tv/top-rated">Top Rated</a></li>
            </ul>

            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">Live TV</li>
              <li className="mb-2 text-sm"><a href="/liveTV">All Channels</a></li>
              <li className="mb-2 text-sm"><a href="/liveTV/category/news">News</a></li>
              <li className="mb-2 text-sm"><a href="/liveTV/category/sports">Sports</a></li>
              <li className="mb-2 text-sm"><a href="/liveTV/category/entertainment">Entertainment</a></li>
              <li className="mb-2 text-sm"><a href="/liveTV/category/documentary">Documentary</a></li>
            </ul>

            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">People</li>
              <li className="mb-2 text-sm"><a href="/person/popular">Popular</a></li>
            </ul>

            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">Trending</li>
              <li className="mb-2 text-sm"><a href="/trending/movie">Movies</a></li>
              <li className="mb-2 text-sm"><a href="/trending/tv">TV Shows</a></li>
              <li className="mb-2 text-sm"><a href="/trending/people">People</a></li>
            </ul>

            <ul className="flex-1">
              <li className="mb-4 text-muted-foreground">Images</li>
              <li className="mb-2 text-sm"><a href="/images">All Images</a></li>
              <li className="mb-2 text-sm"><a href="/images?rat=s">Safe Images</a></li>
              <li className="mb-2 text-sm"><a href="/images?rat=sug">Suggestive Images</a></li>
            </ul>
          </div>

          {/* Bottom Info */}
          <div className="flex flex-col justify-between gap-12 xl:flex-row xl:items-center">
            <div className="text-sm text-muted-foreground">
              <p>© 2025 Cinevo. All rights reserved.</p>
              <p>
                <a className="underline transition-colors hover:text-foreground" href="/dmca">
                  DMCA
                </a>
              </p>
              <p className="mt-8">
                This product uses the TMDB API but is not endorsed or certified by{' '}
                <a
                  href="https://www.themoviedb.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b text-foreground"
                >
                  TMDB
                </a>
                .
              </p>
            </div>

            <div className="hidden gap-2 md:flex">
              <a
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
                href="/game"
              >
                <Gamepad2 className="inline size-4 align-middle md:mr-2" />
                <span className="sr-only md:not-sr-only">Play Game</span>
              </a>
              <Button variant="outline" aria-label="Submit a bug">
                <Bug className="inline size-4 align-middle md:mr-2" />
                <span className="sr-only md:not-sr-only">Submit a bug</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
