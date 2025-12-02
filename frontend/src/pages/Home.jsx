import React from 'react';
import { Film, Tv } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import MovieCarousel from '../components/MovieCarousel';
import FeaturedCard from '../components/FeaturedCard';
import TVCarousel from '../components/TVCarousel';
import { 
  trendingMovie, 
  trendingMovies, 
  netflixMovies, 
  trendingTVShows, 
  featuredContent 
} from '../mockData';

const Home = () => {
  return (
    <div className="App">
      <Header />

      <main className="relative flex-1 py-4">
        <section className="pt-0">
          <div className="container space-y-8">
            <h1 className="sr-only">Cinevo - Discover Trending Movies and TV Shows</h1>
            <h2 className="sr-only">Featured Content</h2>

            {/* Main Hero Section */}
            <HeroSection content={trendingMovie} />

            {/* Netflix Provider Section */}
            <section aria-labelledby="providers-section-home">
              <h2 id="providers-section-home" className="sr-only">Watch by Provider</h2>
              
              <section aria-labelledby="providers-section-heading" className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-block">
                    <img
                      src="https://image.tmdb.org/t/p/w92/pbpMk2JmcoNnQwx5JGpXngfoWtp.jpg"
                      alt="Netflix"
                      className="h-8 w-auto object-contain md:h-10"
                      loading="lazy"
                    />
                  </span>
                  <h2 id="providers-section-heading" className="text-2xl font-semibold leading-tight md:text-3xl">
                    Watch Netflix Movies
                  </h2>
                </div>

                <p className="max-w-3xl text-sm text-muted-foreground md:text-base">
                  Explore what's hot on Netflix — from films to global hits — and watch those titles on Cinevo. Same content, your preferred experience.
                </p>

                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-px w-full"></div>

                {/* Netflix Movies Carousel */}
                <MovieCarousel 
                  title="Trending on Netflix — Watch on Cinevo"
                  items={netflixMovies}
                  type="movie"
                  exploreLink="/discover/movie?with_watch_providers=8"
                />
              </section>
            </section>

            {/* Game Section */}
            <section aria-labelledby="game-section-heading">
              <h2 id="game-section-heading" className="sr-only">Interactive Game</h2>
              <a className="group block" target="_blank" rel="noopener noreferrer" href="/game">
                <div className="relative h-[200px] overflow-hidden rounded-lg md:h-[300px]">
                  <img
                    src="/video_cover.jpg"
                    alt="Cinevo - The Race Game"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                  />
                  <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <h2 className="mb-2 text-2xl font-bold md:text-4xl">Play Cinevo Racing Game</h2>
                      <p className="text-sm opacity-90 md:text-lg">Experience the thrill of high-speed racing</p>
                    </div>
                  </div>
                </div>
              </a>
            </section>

            {/* Trending Movies Section */}
            <section aria-labelledby="trending-movies-heading">
              <h2 id="trending-movies-heading" className="sr-only">Trending Movies Collection</h2>
              <MovieCarousel 
                title="Trending Movies"
                items={trendingMovies}
                type="movie"
                exploreLink="/trending/movie"
              />
            </section>

            {/* Featured Content Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {featuredContent.map((content, index) => (
                <FeaturedCard key={index} content={content} />
              ))}
            </div>

            {/* Trending TV Shows Section */}
            <MovieCarousel 
              title="Trending TV Shows"
              items={trendingTVShows}
              type="tv"
              exploreLink="/trending/tv"
            />

            {/* Additional Featured Content */}
            <div className="grid gap-4 md:grid-cols-2">
              <FeaturedCard content={{
                id: 1259102,
                title: "Eternity",
                overview: "In an afterlife where souls have one week to decide where to spend eternity, Joan is faced with the impossible choice between the man she spent her life with and her first love, who died young and has waited decades for her to arrive.",
                backdrop_path: "/oN9YR2ND8UPmP1y4nN5StJOD1RG.jpg",
                vote_average: 7.5,
                release_date: "2025",
                type: "movie"
              }} />
              
              <FeaturedCard content={{
                id: 1525091,
                title: "All the Empty Rooms",
                overview: "A journalist and a photographer set out to memorialize the bedrooms left behind by children killed in school shootings.",
                backdrop_path: "/gFA4Dn0PJJDXV4XPzO8ZPQLRvvH.jpg",
                vote_average: 0.0,
                release_date: "2025",
                type: "movie"
              }} />

              <FeaturedCard content={{
                id: 271053,
                name: "I Love LA",
                overview: "A codependent friend group navigates life and love in Los Angeles. With aspirations of becoming a talent manager, Maia is stalled out as an assistant while living with her boyfriend...until her longtime best friend and frenzied influencer Tallulah returns.",
                backdrop_path: "/bkX6xK2YzHiwjRYpelXQLzRnT0Y.jpg",
                vote_average: 0.0,
                first_air_date: "2025",
                type: "tv"
              }} />

              <FeaturedCard content={{
                id: 95171,
                name: "Prehistoric Planet",
                overview: "Experience the wonders of our world like never before in this epic series from Jon Favreau and the producers of Planet Earth. Travel back 66 million years to when majestic dinosaurs and extraordinary creatures roamed the lands, seas, and skies.",
                backdrop_path: "/6EmuYBkQnCcf5dB9iuz0SmjEt5s.jpg",
                vote_average: 8.0,
                first_air_date: "2022",
                type: "tv"
              }} />
            </div>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-2">
              <a
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 rounded-md px-8 h-auto flex-col gap-2 py-4 text-center text-sm font-medium md:text-base"
                href="/movie/popular"
              >
                <Film className="size-6" />
                <span>Popular Movies</span>
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 rounded-md px-8 h-auto flex-col gap-2 py-4 text-center text-sm font-medium md:text-base"
                href="/tv/popular"
              >
                <Tv className="size-6" />
                <span>Popular Series</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
