export enum MediaType {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
  DOCUMENT = "DOCUMENT",
  ARCHIVE = "ARCHIVE",
  OTHER = "OTHER",
}

export enum MediaStatus {
  UPLOADING = "UPLOADING",
  READY = "READY",
  STALE = "STALE",
}

export enum MediaAccess {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
}

export interface Media {
  id: number;
  name: string;
  extension: string;
  type: MediaType;
  access: MediaAccess;
  size: any;
  path: string;
  thumb_path: any;
  status: MediaStatus;
  user_id: any;
  meta: any;
}

export interface InitMediaRequest {
  name: string;
  size: number;
  type: MediaType;
  public: boolean;
}

export interface InitMediaResponse {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
  mediaId: number;
  bucket: string;
  location: string;
  region: string;
}

export interface FinalizeMediaRequest {
  id: number;
}
