import { apiClient } from "./client";

export interface GuideDto {
  _id: string;
  title: string;
  keywords: string[];
  steps: string[];
}

export function fetchGuides() {
  return apiClient.get<GuideDto[]>("/api/guides");
}
