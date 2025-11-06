"use client";

import React from "react";
import Image from "next/image";
import { Carousel, CarouselItem, CarouselContent } from "./ui/carousel";
import companies from "../app/data/companies.json"; // Adjust the import path as necessary
import Autoplay from "embla-carousel-autoplay";

const CompanyCarousel = () => {
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      loop={true}
      align="start"
    >
      <CarouselContent className="flex gap-4 sm:gap-20 p-4">
        {companies.map(({ name, path, id }) => (
          <CarouselItem key={id} className="flex justify-center items-center p-4 basis-1/3 
          sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
            <Image
              src={`/${path}`} // Corrected path
              alt={name}
              width={200}
              height={56}
              className="rounded-lg object-contain"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default CompanyCarousel;
