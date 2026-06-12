import type { Asset, Country } from "@/db/schema";

export type { Asset, Country };

export interface CountryDetail extends Country {
  assets: Asset[];
}

/** What the user currently has selected on the globe. */
export interface Selection {
  /** world-atlas feature name, always available. */
  name: string;
  /** alpha-2 code when the country exists in the database. */
  isoCode?: string;
  /** Camera focus point. */
  lat: number;
  lng: number;
}
