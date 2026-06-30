"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Church, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const { heroSlides } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const activeSlides = heroSlides.filter((slide) => slide.isActive);

  const nextSlide = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prevSlide = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setCurrentSlide(
      (prev) => (prev - 1 + activeSlides.length) % activeSlides.length,
    );
  }, [activeSlides.length]);

  useEffect(() => {
    if (!isAutoPlaying || activeSlides.length <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 2000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, activeSlides.length]);

  useEffect(() => {
    if (currentSlide >= activeSlides.length && activeSlides.length > 0) {
      setCurrentSlide(0);
    }
  }, [activeSlides.length, currentSlide]);

  if (activeSlides.length === 0) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-muted/30 to-background text-foreground pt-24 pb-14 lg:pt-32 lg:pb-16">
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-background/60 border border-border shadow-sm backdrop-blur-md text-muted-foreground mb-7">
            <Church className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium tracking-wide">
              Centre Chretien de Reveil
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            Bienvenue dans notre{" "}
            <span className="text-primary">Librairie Spirituelle</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Decouvrez des enseignements et ressources chretiennes pour votre
            edification spirituelle.
          </p>
        </div>
      </section>
    );
  }

  const slide = activeSlides[currentSlide];

  return (
    <section
      className="relative overflow-hidden text-foreground min-h-[600px] lg:min-h-[700px]"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Image de fond - plein écran, sans filtre */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${slide.image || "/images/hero-default.jpg"})`,
          }}
        />
        {/* Léger dégradé sombre en bas uniquement pour lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Contenu centré */}
      <div className="relative container mx-auto px-4 pt-24 pb-16 lg:pt-32 lg:pb-20 flex flex-col items-center justify-center min-h-[600px] lg:min-h-[700px] text-center">
        {/* Badge */}
        {slide.subtitle && (
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 border border-white/30 shadow-sm backdrop-blur-sm text-white mb-7">
            <span className="text-sm font-medium tracking-wide">
              {slide.subtitle}
            </span>
          </div>
        )}

        {/* Titre */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight mb-6 text-white drop-shadow-lg">
          {slide.title.split(" ").map((word, i, arr) => {
            if (i >= arr.length - 2) {
              return (
                <span key={i} className="text-primary">
                  {word}{" "}
                </span>
              );
            }
            return word + " ";
          })}
        </h1>

        {/* Description (optionnelle) */}
        {slide.description && (
          <p className="text-base md:text-lg lg:text-xl text-white/90 leading-relaxed mb-10 max-w-2xl drop-shadow">
            {slide.description}
          </p>
        )}
      </div>

      {/* Boutons (optionnels) - positionnés vers le pied de la section */}
      {slide.buttonText && slide.buttonLink && (
        <div className="absolute bottom-20 lg:bottom-24 left-1/2 -translate-x-1/2 w-full px-4">
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300 px-7"
              asChild
            >
              <Link href={slide.buttonLink}>
                {slide.buttonText}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button
              size="lg"
              className="bg-white/20 text-white border border-white/40 hover:bg-white hover:text-primary shadow-sm hover:shadow-lg transition-all duration-300 px-7 font-semibold backdrop-blur-sm"
              asChild
            >
              <Link href="/livres">Voir les livres</Link>
            </Button>
          </div>
        </div>
      )}

      {/* Navigation */}
      {activeSlides.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 lg:h-12 lg:w-12 rounded-full bg-white/20 backdrop-blur-sm shadow-lg border-white/30 hover:bg-white/40 text-white z-10"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 lg:h-12 lg:w-12 rounded-full bg-white/20 backdrop-blur-sm shadow-lg border-white/30 hover:bg-white/40 text-white z-10"
            onClick={nextSlide}
          >
            <ChevronRight className="h-5 w-5 lg:h-6 lg:w-6" />
          </Button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {activeSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === currentSlide
                    ? "w-8 bg-primary"
                    : "w-2 bg-white/50 hover:bg-white/80",
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
