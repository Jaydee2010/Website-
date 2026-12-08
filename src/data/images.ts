/**
 * Centralised image configuration for Arievegold Concept.
 * Replace `src` with final commissioned photography before launch.
 * Every image slot specifies explicit width/height and descriptive alt text.
 */

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
  caption?: string;
}

export const IMAGES = {
  heroEstate: {
    id: 'hero-estate',
    src: '/src/assets/images/hero_abuja_estate_1796757176398.jpg',
    alt: 'Modern detached duplex residences with flat concealed roofs, warm sand rendered walls, compound perimeter gates, paved stone driveway, and young palms beneath distant Abuja granite hills in warm daylight',
    width: 1600,
    height: 900,
    objectPosition: '50% 45%',
  },
  aboutCompound: {
    id: 'about-compound',
    src: '/src/assets/images/about_abuja_compound_1796757175596.jpg',
    alt: 'Contemporary Nigerian residential duplex facade with recessed travertine stone entry porch, ivory rendered walls, manicured lawn, and young palm tree in late afternoon Abuja sunlight',
    width: 960,
    height: 1280,
    objectPosition: '50% 40%',
    caption: 'Fig. 01 · [PROJECT NAME]',
  },
  detachedDuplex: {
    id: 'prop-detached-duplex',
    src: '/src/assets/images/prop_detached_duplex_1796757176031.jpg',
    alt: 'Two-storey 4-bedroom detached duplex with flat parapet roof, beige and charcoal rendered facade, glazed windows, paved interlock driveway, and steel-and-timber compound gate',
    width: 1200,
    height: 900,
    objectPosition: '50% 50%',
  },
  terraceResidence: {
    id: 'prop-terrace-residence',
    src: '/src/assets/images/prop_terrace_residence_1796757175737.jpg',
    alt: 'Row of contemporary 3-bedroom terrace residences with concealed roofs, warm bone stucco elevations, private stone-paved carports, and ornamental palms along a quiet estate street',
    width: 960,
    height: 1280,
    objectPosition: '50% 45%',
  },
  contemporaryApartment: {
    id: 'prop-contemporary-apartment',
    src: '/src/assets/images/prop_contemporary_apartment_1796757176410.jpg',
    alt: 'Three-storey 2-bedroom contemporary apartment building with recessed balconies, timber-toned soffits, cream rendered walls, landscaped palm courtyard, and paved resident parking',
    width: 1200,
    height: 900,
    objectPosition: '50% 50%',
  },
  servicedPlot: {
    id: 'prop-serviced-plot',
    src: '/src/assets/images/prop_serviced_plot_1796757178960.jpg',
    alt: 'Cleared and levelled red-laterite serviced residential land plot in FCT Abuja with white concrete survey boundary beacons, paved estate access road, concrete drainage curbs, and granite hills in the distance',
    width: 1600,
    height: 900,
    objectPosition: '50% 55%',
  },
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;
