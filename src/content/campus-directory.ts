import {
  campusPoints,
  campusUnlocatedSectors,
  type CampusSector,
} from "./campus";
import { services } from "./services";

export const campusDirectory: CampusSector[] = [
  ...campusPoints.map((point) => {
    const service = services.find(({ slug }) => slug === point.orientation)!;
    return { ...point, name: service.sector!, location: service.location! };
  }),
  { slug: "oxygen-hub", name: "Oxygeni Hub", location: "Localização a confirmar.", locationPending: true },
  ...campusUnlocatedSectors.map((sector) => ({
    ...sector,
    locationPending: true,
  })),
];

export const campusMapPoints = campusDirectory.filter(
  (sector): sector is CampusSector & { position: [number, number] } => !!sector.position,
);
