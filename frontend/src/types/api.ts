export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface HealthCheckData {
  service: string;
  environment: string;
  timestamp: string;
}
