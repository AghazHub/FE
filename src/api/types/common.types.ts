export interface PaginatedResponse {
  total: number;
}

export interface MessageResponse {
  message: string;
  id?: string;
}

export interface SuccessResponse {
  success: boolean;
  message: string;
}

export interface CountResponse {
  count: number;
}

export interface DeleteResponse {
  message: string;
  id: string;
}

export interface CustomFieldDefinition {
  name: string;
  isHiddenFromClient: boolean;
  [key: string]: any;
}

export interface CustomFieldsObject {
  [fieldName: string]: {
    hiddenFromClient: boolean;
  };
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}
