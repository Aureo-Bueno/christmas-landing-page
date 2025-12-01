"use client";

import { About } from "@/components/about";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header/styles";
import { Hero } from "@/components/hero";

export default function ChristmasLandingPage() {
  return (
    <Container>
      <Header />

      <Hero />

      <About />

      <Gallery />

      <Footer />
    </Container>
  );
}
