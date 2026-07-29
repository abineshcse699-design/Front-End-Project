import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const API_BASE = 'http://localhost:4000/api';
const TOKEN_KEY = 'superAdminToken';

export interface Organization {
  id: number;
  name: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class SuperAdminService {
  // Signal so components can react to login/logout without manual polling.
  token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));

  constructor(private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return !!this.token();
  }

  login(email: string, password: string): Observable<{ token: string }> {
    return this.http
      .post<{ token: string }>(`${API_BASE}/super-admin/login`, { email, password })
      .pipe(
        tap((res) => {
          this.token.set(res.token);
          sessionStorage.setItem(TOKEN_KEY, res.token);
        })
      );
  }

  logout(): void {
    this.token.set(null);
    sessionStorage.removeItem(TOKEN_KEY);
  }

  private authHeaders() {
    return { Authorization: `Bearer ${this.token()}` };
  }

  listOrganizations(): Observable<Organization[]> {
    return this.http.get<Organization[]>(`${API_BASE}/super-admin/organizations`, {
      headers: this.authHeaders(),
    });
  }

  createOrganization(name: string): Observable<Organization> {
    return this.http.post<Organization>(
      `${API_BASE}/super-admin/organizations`,
      { name },
      { headers: this.authHeaders() }
    );
  }
}
