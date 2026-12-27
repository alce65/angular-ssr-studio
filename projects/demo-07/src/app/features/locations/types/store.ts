export interface Store {
  id: string;
  type: string;
  name: string;
  address: Address;
  coordinates: Coordinates;
}

interface Coordinates {
  lat: number;
  lng: number;
}

interface Address {
  streetAddressLine1: string;
  streetAddressLine2: string | null;
  streetAddressLine3: string | null;
  city: string;
  countrySubdivisionCode: string;
  countryCode: string;
  postalCode: string;
  countyCode: null;
}
