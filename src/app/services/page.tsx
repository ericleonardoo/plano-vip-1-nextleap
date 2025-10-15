import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollAnimationWrapper } from '@/components/shared/scroll-animation-wrapper';
import { services } from '@/lib/data';

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollAnimationWrapper>
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Nossos Serviços
            </h1>
            <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl mt-4">
              Soluções abrangentes para capacitar sua empresa e impulsionar o sucesso em um cenário competitivo.
            </p>
          </ScrollAnimationWrapper>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ScrollAnimationWrapper key={service.slug} delay={index * 0.1}>
                <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <service.icon className="h-10 w-10 text-primary flex-shrink-0" />
                      <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground mb-4 flex-grow">{service.shortDescription}</p>
                    <Button variant="link" asChild className="p-0 self-start">
                      <Link href={`/services/${service.slug}`}>Saiba Mais <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
