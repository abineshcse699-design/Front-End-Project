import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE = 'http://localhost:4000/api';

export interface PublicOrganization {
  id: number;
  name: string;
}

export interface FeatureCheckResult {
  key: string;
  enabled: boolean;
  orgName: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  listOrganizations(): Observable<PublicOrganization[]> {
    return this.http.get<PublicOrganization[]>(`${API_BASE}/user/organizations`);
  }

  checkFeature(orgId: number, key: string): Observable<FeatureCheckResult> {
    return this.http.post<FeatureCheckResult>(`${API_BASE}/user/check-feature`, { orgId, key });
  }
}
