import { gallery, photoCredit } from '../../constants/galleries/GalleryConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import Photo from '../../components/media/Photo';
import PhotoHero from '../../components/sections/PhotoHero';
import EstimateCTA from '../../components/sections/EstimateCTA';

export default function OurWorkView() {
  useSEO({
    title: 'Our Work: Tree Removal and Trimming | Southeast Arbor Care',
    description:
      'The tree jobs we do across southeast Harris County: sectional takedowns, rigging over structures, storm response, stump grinding and clearance pruning.',
    path: '/our-work',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Our Work', path: '/our-work' },
      ]),
    ],
  });

  return (
    <>
      <PhotoHero
        compact
        image="/photos/climber-2.jpg"
        alt="An arborist high in a tree working on a limb"
        eyebrow="Our work"
        title="Tree work across southeast Harris County"
        intro="A tree company is worth exactly what its photographs show. These are the kinds of jobs that go out of the Thornwood yard every week."
        crumbs={[{ name: 'Home', path: '/' }]}
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((shot, i) => (
            <figure
              key={shot.src}
              className={`group ${i % 5 === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            >
              <div
                className={`overflow-hidden bg-raised ${
                  i % 5 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <Photo
                  src={shot.src}
                  alt={shot.alt}
                  sizes="(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block display h3 text-heading">{shot.caption}</span>
                <span className="mt-1 block text-[0.92rem] leading-relaxed text-body">
                  {shot.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="shell mt-10 text-[0.8rem] italic text-body">{photoCredit}</p>
      </section>

      <EstimateCTA />
    </>
  );
}
