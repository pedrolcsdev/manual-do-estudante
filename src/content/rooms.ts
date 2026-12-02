export const rooms = [
  ...[1, 2, 3].flatMap((floor) =>
    Array.from({ length: 10 }, (_, index) => ({
      name: `Sala ${floor * 100 + index + 1}`,
      location: floor === 1 ? "CEUMA I" : floor === 2 ? "CEUMA II" : "CEUMA III",
      oxygen: false,
    })),
  ),
  ...Array.from({ length: 8 }, (_, index) => ({
    name: `Laboratório de tecnologia ${index + 1}`,
    location: "Oxygeni Hub",
    oxygen: true,
  })),
  ...["Sala Google", "Sala 6 (CIX)", "Sala Apple", "Sala Pitch", "Sala Incode", "Sala reset", "Sala Colab"].map((name) => ({
    name,
    location: "Oxygeni Hub",
    oxygen: true,
  })),
];
