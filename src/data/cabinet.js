export const officeAddress = {
  building: "Immeuble ADA HOME",
  floor: "1er étage",
  district: "Hamdallaye ACI 2000",
  city: "Bamako",
  country: "Mali",
};

export const officeMap = {
  neighborhoodCenter: [12.63388, -8.027],
  coordinates: null,
};

export const instagramUrl = "";
export const officePhones = ["+223 75 02 13 41", "+223 90 31 99 24"].map(number => ({
  number,
  href: `tel:${number.replace(/\s+/g, "")}`,
}));
