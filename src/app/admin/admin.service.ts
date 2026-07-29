import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const API_BASE = 'http://localhost:4000/api';
const TOKEN_KEY = 'orgAdminToken';
const ORG_NAME_KEY = 'orgAdminOrgName';

export interface FeatureFlag {
  id: number;
  key: string;
  enabled: boolean;
  orgId: number;
  createdAt: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));
  orgName = signal<string | null>(sessionStorage.getItem(ORG_NAME_KEY));

  constructor(private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return !!this.token();
  }

  signup(orgId: number, email: string, password: string): Observable<unknown> {
    return this.http.post(`${API_BASE}/admin/signup`, { orgId, email, password });
  }

  login(email: string, password: string): Observable<{ token: string; orgId: number; orgName: string }> {
    return this.http
      .post<{ token: string; orgId: number; orgName: string }>(`${API_BASE}/admin/login`, {
        email,
        password,
      })
      .pipe(
        tap((res) => {
          this.token.set(res.token);
          this.orgName.set(res.orgName);
          sessionStorage.setItem(TOKEN_KEY, res.token);
          sessionStorage.setItem(ORG_NAME_KEY, res.orgName || '');
        })
      );
  }

  logout(): void {
    this.token.set(null);
    this.orgName.set(null);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(ORG_NAME_KEY);
  }

  private authHeaders() {
    return { Authorization: `Bearer ${this.token()}` };
  }

  listFlags(): Observable<FeatureFlag[]> {
    return this.http.get<FeatureFlag[]>(`${API_BASE}/admin/feature-flags`, {
      headers: this.authHeaders(),
    });
  }

  createFlag(key: string, enabled: boolean): Observable<FeatureFlag> {
    return this.http.post<FeatureFlag>(
      `${API_BASE}/admin/feature-flags`,
      { key, enabled },
      { headers: this.authHeaders() }
    );
  }

  updateFlag(id: number, enabled: boolean): Observable<FeatureFlag> {
    return this.http.put<FeatureFlag>(
      `${API_BASE}/admin/feature-flags/${id}`,
      { enabled },
      { headers: this.authHeaders() }
    );
  }

  deleteFlag(id: number): Observable<FeatureFlag> {
    return this.http.delete<FeatureFlag>(`${API_BASE}/admin/feature-flags/${id}`, {
      headers: this.authHeaders(),
    });
  }
}
