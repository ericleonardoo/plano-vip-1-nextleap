import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { navLinks } from "@/lib/data";

export function Footer() {
  const socialLinks = [
    { name: "Twitter", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Facebook", href: "#" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-primary mb-4">
              <Logo className="h-8 w-8" />
              <span className="text-xl font-bold font-headline">Narrativa Corporativa</span>
            </Link>
            <p className="text-sm text-muted-foreground">Construindo confiança e autoridade através de storytelling poderoso.</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Política de Privacidade</Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Termos de Serviço</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Siga-nos</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  <span className="sr-only">{link.name}</span>
                  {/* Placeholder for social icons */}
                  <div className="h-6 w-6 border rounded-full"></div>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Narrativa Corporativa. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
