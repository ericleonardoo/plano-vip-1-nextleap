import { notFound } from 'next/navigation';
import Image from 'next/image';
import { caseStudies } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollAnimationWrapper } from '@/components/shared/scroll-animation-wrapper';

export async function generateStaticParams() {
  return caseStudies.map((post) => ({
    slug: post.slug,
  }));
}

export default function CaseStudyDetailPage({ params }: { params: { slug:string }}) {
  const post = caseStudies.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find(p => p.id === post.image);

  return (
    <main className="flex-1">
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollAnimationWrapper>
            <p className="font-semibold text-primary mb-2">{post.date} por {post.author}</p>
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {post.title}
            </h1>
          </ScrollAnimationWrapper>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <article className="prose prose-lg max-w-4xl mx-auto">
            <ScrollAnimationWrapper>
                {postImage && (
                    <div className="relative w-full h-72 md:h-96 rounded-lg overflow-hidden mb-12">
                        <Image 
                            src={postImage.imageUrl}
                            alt={post.title}
                            fill
                            className="object-cover"
                            data-ai-hint={postImage.imageHint}
                        />
                    </div>
                )}
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper delay={0.2}>
              <p className="lead">{post.excerpt}</p>
              <p>{post.content}</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. 
              </p>
              <p>
                Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet.
              </p>
            </ScrollAnimationWrapper>
          </article>
        </div>
      </section>
    </main>
  );
}
