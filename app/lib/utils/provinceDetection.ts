import { provinces } from "@/lib/data/demoContent";
import { Coordinates } from "@/lib/utils/geolocation";

export function detectProvinceFromCoordinates(coords: Coordinates) {
  if (coords.latitude > 10) {
    return provinces.find((province) => province.id === "cebu");
  }

  return provinces.find((province) => province.id === "bohol");
}
