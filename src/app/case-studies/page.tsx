import Image from "next/image";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollAnimationWrapper } from '@/components/shared/scroll-animation-wrapper';
import { caseStudies } from '@/lib/data';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function CaseStudiesPage() {
  return (
    <main className="flex-1">
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollAnimationWrapper>
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Estudos de Caso
            </h1>
            <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl mt-4">
              Descubra como ajudamos empresas como a sua a superar desafios e alcançar seus objetivos.
            </p>
          </ScrollAnimationWrapper>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => {
              const studyImage = PlaceHolderImages.find(p => p.id === study.image);
              return (
                <ScrollAnimationWrapper key={study.slug} delay={index * 0.1}>
                  <Card className="overflow-hidden h-full flex flex-col group">
                    {studyImage && (
                      <div className="overflow-hidden">
                        <Image
                          src={studyImage.imageUrl}
                          alt={study.title}
                          width={600}
                          height={400}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          data-ai-hint={studyImage.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline">{study.title}</CardTitle>
                      <CardDescription>{study.date} por {study.author}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{study.excerpt}</p>
                    </CardContent>
                    <CardContent>
                      <Button variant="link" asChild className="p-0">
                        <Link href={`/case-studies/${study.slug}`}>Ler Estudo de Caso <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollAnimationWrapper>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
