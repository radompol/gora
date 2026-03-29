import { AccommodationItem } from "@/lib/types";

export interface AccommodationProviderAdapter {
  providerName: string;
  searchByProvince(provinceId: string): Promise<AccommodationItem[]>;
}

export class GooglePlacesAccommodationAdapter implements AccommodationProviderAdapter {
  providerName = "google_places";
  async searchByProvince(provinceId: string): Promise<AccommodationItem[]> {
    void provinceId;
    return [];
  }
}

export class AffiliateHotelProviderAdapter implements AccommodationProviderAdapter {
  providerName = "affiliate_hotel";
  async searchByProvince(provinceId: string): Promise<AccommodationItem[]> {
    void provinceId;
    return [];
  }
}

export class ManualImportAccommodationAdapter implements AccommodationProviderAdapter {
  providerName = "manual_import";
  async searchByProvince(provinceId: string): Promise<AccommodationItem[]> {
    void provinceId;
    return [];
  }
}

export function normalizeAccommodation(item: AccommodationItem): AccommodationItem {
  return {
    ...item,
    rawPayload: item.rawPayload ?? {}
  };
}
