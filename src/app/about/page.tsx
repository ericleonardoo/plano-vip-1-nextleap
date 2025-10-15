import Image from "next/image";
import { ScrollAnimationWrapper } from "@/components/shared/scroll-animation-wrapper";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { timelineEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AboutPage() {
    const aboutHeroImage = PlaceHolderImages.find(p => p.id === 'about-us-hero');

    return (
        <main className="flex-1">
            <section className="py-20 md:py-32 bg-secondary">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <ScrollAnimationWrapper>
                        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
                            Nossa História
                        </h1>
                        <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl mt-4">
                            De um começo humilde a um parceiro de confiança da indústria, nossa jornada é de paixão, persistência e parceria.
                        </p>
                    </ScrollAnimationWrapper>
                </div>
            </section>

            {aboutHeroImage && (
                 <section className="container mx-auto px-4 md:px-6 -mt-16">
                    <ScrollAnimationWrapper>
                        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-2xl">
                            <Image
                                src={aboutHeroImage.imageUrl}
                                alt={aboutHeroImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={aboutHeroImage.imageHint}
                            />
                        </div>
                    </ScrollAnimationWrapper>
                </section>
            )}

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <ScrollAnimationWrapper className="text-center mb-16">
                        <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Nossa Linha do Tempo</h2>
                        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                            Uma jornada de crescimento, inovação e sucesso.
                        </p>
                    </ScrollAnimationWrapper>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>

                        {timelineEvents.map((event, index) => (
                            <ScrollAnimationWrapper key={index} className="mb-12 md:mb-0">
                                <div className="relative flex items-center md:items-start flex-col md:flex-row">
                                    <div className={cn(
                                        "md:w-1/2 flex",
                                        index % 2 === 0 ? "md:justify-end md:pr-8" : "md:justify-start md:pl-8 md:flex-row-reverse"
                                    )}>
                                        <div className="w-full md:max-w-md p-6 bg-card rounded-lg shadow-md border">
                                            <h3 className="text-2xl font-headline font-bold text-primary">{event.year}</h3>
                                            <h4 className="text-xl font-semibold font-headline mt-2">{event.title}</h4>
                                            <p className="mt-2 text-muted-foreground">{event.description}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Timeline Dot */}
                                    <div className="absolute left-1/2 top-8 -translate-x-1/2 -translate-y-4 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block"></div>
                                    <div className="md:w-1/2"></div>
                                </div>
                            </ScrollAnimationWrapper>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
