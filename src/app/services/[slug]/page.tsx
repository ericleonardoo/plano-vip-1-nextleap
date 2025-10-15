import { notFound } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { services } from '@/lib/data';
import { ScrollAnimationWrapper } from '@/components/shared/scroll-animation-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="flex-1">
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollAnimationWrapper>
            <div className="flex items-center gap-6">
              <service.icon className="h-16 w-16 text-primary flex-shrink-0" />
              <div>
                <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
                  {service.title}
                </h1>
                <p className="max-w-3xl text-muted-foreground md:text-xl mt-2">
                  {service.shortDescription}
                </p>
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <ScrollAnimationWrapper>
                <h2 className="text-2xl font-headline font-semibold mb-4">Visão Geral do Serviço</h2>
                <div className="prose prose-lg max-w-none">
                    <p>{service.description}</p>
                </div>
              </ScrollAnimationWrapper>
            </div>
            <div className="md:col-span-1">
              <ScrollAnimationWrapper delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Principais Benefícios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
