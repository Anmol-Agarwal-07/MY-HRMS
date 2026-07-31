export interface Department {
  id: number;
  designationTypeId: number;
  name: string;
  designationTypeName: string;
  description: string;
}

export interface DepartmentPayload {
  id?: number;
  designationTypeId: number;
  name: string;
  description: string;
}
