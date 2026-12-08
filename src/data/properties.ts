import { ImageKey } from './images';

export interface SpecPair {
  label: string;
  value: string;
}

export interface PropertyUnit {
  id: string;
  refCode: string;
  title: string;
  neighbourhood: string;
  imageKey: ImageKey;
  cropClass: string;
  price: string;
  specs: SpecPair[];
  ctaLabel: string;
  bookingOptionValue: string;
}

export const PROPERTIES: PropertyUnit[] = [
  {
    id: 'detached-duplex',
    refCode: 'UNIT 01',
    title: '4-Bedroom Detached Duplex, FCT, Abuja',
    neighbourhood: '[DISTRICT, e.g. Lokogoma / Guzape / Katampe: CONFIRM]',
    imageKey: 'detachedDuplex',
    cropClass: 'aspect-[4/3]',
    price: '[₦ PRICE PLACEHOLDER]',
    specs: [
      { label: 'PLOT', value: '[PLOT / SQM SIZE]' },
      { label: 'TITLE', value: '[TITLE PLACEHOLDER]' },
      { label: 'BEDS', value: '4 En-suite' },
      { label: 'PARKING', value: '[PARKING SPECS]' },
    ],
    ctaLabel: 'Schedule Viewing',
    bookingOptionValue: '4-Bedroom Detached Duplex, FCT, Abuja',
  },
  {
    id: 'terrace-residence',
    refCode: 'UNIT 02',
    title: '3-Bedroom Terrace Residence, Abuja',
    neighbourhood: '[DISTRICT, e.g. Lokogoma / Guzape / Katampe: CONFIRM]',
    imageKey: 'terraceResidence',
    cropClass: 'aspect-[4/5]',
    price: '[₦ PRICE PLACEHOLDER]',
    specs: [
      { label: 'AREA', value: '[SQM SPECS]' },
      { label: 'TITLE', value: '[TITLE PLACEHOLDER]' },
      { label: 'BEDS', value: '3 En-suite' },
      { label: 'PARKING', value: '[PARKING SPECS]' },
    ],
    ctaLabel: 'Schedule Viewing',
    bookingOptionValue: '3-Bedroom Terrace Residence, Abuja',
  },
  {
    id: 'contemporary-apartment',
    refCode: 'UNIT 03',
    title: '2-Bedroom Contemporary Apartment',
    neighbourhood: '[DISTRICT, e.g. Lokogoma / Guzape / Katampe: CONFIRM]',
    imageKey: 'contemporaryApartment',
    cropClass: 'aspect-[3/2]',
    price: '[₦ PRICE PLACEHOLDER]',
    specs: [
      { label: 'FLOOR', value: '[FLOOR / ESTATE SPECS]' },
      { label: 'TITLE', value: '[TITLE PLACEHOLDER]' },
      { label: 'BEDS', value: '2 Bedrooms' },
      { label: 'ESTATE', value: '[ESTATE SPECS]' },
    ],
    ctaLabel: 'Request Floorplan',
    bookingOptionValue: '2-Bedroom Contemporary Apartment',
  },
  {
    id: 'serviced-plot',
    refCode: 'UNIT 04',
    title: 'Serviced Residential Plot',
    neighbourhood: '[DISTRICT, e.g. Lokogoma / Guzape / Katampe: CONFIRM]',
    imageKey: 'servicedPlot',
    cropClass: 'aspect-[16/10]',
    price: '[₦ PRICE PLACEHOLDER]',
    specs: [
      { label: 'PLOT', value: '[SIZE IN SQM]' },
      { label: 'TITLE', value: '[TITLE PLACEHOLDER]' },
      { label: 'USE', value: 'Residential' },
      { label: 'ACCESS', value: 'Graded Road' },
    ],
    ctaLabel: 'Book Site Visit',
    bookingOptionValue: 'Serviced Residential Plot',
  },
];

export const BOOKING_UNIT_OPTIONS = [
  ...PROPERTIES.map((p) => p.bookingOptionValue),
  'Not sure yet',
];
