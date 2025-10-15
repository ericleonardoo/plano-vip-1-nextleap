"use client";

import { ScrollAnimationWrapper } from "@/components/shared/scroll-animation-wrapper";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex-1">
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollAnimationWrapper>
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Entre em Contato
            </h1>
            <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl mt-4">
              Adoraríamos ouvir de você. Se você tem uma pergunta sobre nossos serviços ou qualquer outra coisa, nossa equipe está pronta para responder a todas as suas perguntas.
            </p>
          </ScrollAnimationWrapper>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto">
                <ScrollAnimationWrapper>
                    <h2 className="text-3xl font-headline font-bold mb-6 text-center">Informações de Contato</h2>
                    <div className="space-y-6 text-lg">
                        <div className="flex items-center gap-4">
                            <MapPin className="h-8 w-8 text-primary" />
                            <span>123 Corporate Lane, Business City, 54321</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="h-8 w-8 text-primary" />
                            <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="h-8 w-8 text-primary" />
                            <a href="mailto:contact@corporatenarrative.com" className="hover:text-primary transition-colors">contato@narrativacorporativa.com</a>
                        </div>
                    </div>
                </ScrollAnimationWrapper>
            </div>
        </div>
      </section>
    </main>
  );
}
