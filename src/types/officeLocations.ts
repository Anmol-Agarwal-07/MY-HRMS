export interface OfficeLocation {
  id: number;
  locationName: string;
  address: string;
  latitude: number;
  longitude: number;
  allowedRadiusMeters: number;
  isActive: boolean;
  createdDate: string;
}

export interface OfficeLocationPayload {
  id?: number;
  locationName: string;
  address: string;
  latitude: number;
  longitude: number;
  allowedRadiusMeters: number;
  isActive: boolean;
}
