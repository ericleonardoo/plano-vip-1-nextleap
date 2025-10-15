import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { services, stats, caseStudies } from "@/lib/data";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { ScrollAnimationWrapper } from "@/components/shared/scroll-animation-wrapper";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover -z-10"
            priority
            data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-primary/70 -z-10" />
        <ScrollAnimationWrapper className="container px-4 md:px-6">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Criando Sua Narrativa Corporativa
          </h1>
          <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl my-6">
            Ajudamos empresas a construir confiança e autoridade através de storytelling poderoso e autêntico e comunicação estratégica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/services">Nossos Serviços</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/contact">Fale Conosco <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </ScrollAnimationWrapper>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {stats.map((stat, index) => (
              <ScrollAnimationWrapper key={index} delay={index * 0.1} className="text-center">
                <h3 className="text-5xl font-bold font-headline text-primary">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-secondary">
        <div className="container px-4 md:px-6">
          <ScrollAnimationWrapper className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Nossos Serviços Principais</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              Um conjunto de soluções projetadas para elevar sua marca e negócio.
            </p>
          </ScrollAnimationWrapper>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service, index) => (
              <ScrollAnimationWrapper key={service.slug} delay={index * 0.1}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <service.icon className="h-10 w-10 text-primary" />
                      <CardTitle className="font-headline">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                    <Button variant="link" asChild className="p-0">
                      <Link href={`/services/${service.slug}`}>Saiba Mais <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimationWrapper>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/services">Ver Todos os Serviços</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
            <ScrollAnimationWrapper className="text-center mb-12">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Histórias de Sucesso</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                Veja como ajudamos nossos clientes a alcançar resultados notáveis.
                </p>
            </ScrollAnimationWrapper>
            <div className="grid gap-8 md:grid-cols-3">
                {caseStudies.map((study, index) => {
                    const studyImage = PlaceHolderImages.find(p => p.id === study.image);
                    return (
                        <ScrollAnimationWrapper key={study.slug} delay={index * 0.1}>
                             <Card className="overflow-hidden h-full flex flex-col group">
                                {studyImage && (
                                    <Image 
                                        src={studyImage.imageUrl}
                                        alt={study.title}
                                        width={600}
                                        height={400}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                        data-ai-hint={studyImage.imageHint}
                                    />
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
                    )
                })}
            </div>
        </div>
      </section>
    </main>
  );
}
