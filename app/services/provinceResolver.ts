import { listProvinces } from "@/lib/data/repositories";
import { detectProvinceFromCoordinates } from "@/lib/utils/provinceDetection";
import { Coordinates } from "@/lib/utils/geolocation";

export async function resolveProvince(coords?: Coordinates, provinceSlug?: string) {
  if (coords) {
    return detectProvinceFromCoordinates(coords);
  }

  if (provinceSlug) {
    const provinces = await listProvinces();
    return provinces.find((province) => province.slug === provinceSlug);
  }

  const provinces = await listProvinces();
  return provinces[0];
}
