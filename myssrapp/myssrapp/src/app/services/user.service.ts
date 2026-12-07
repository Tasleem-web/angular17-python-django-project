import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';

export interface User {
  id?: number;
  name: string;
  email?: string;
  description?: string;
  image_base64?: string;
  image_id?: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${API_BASE_URL}items`;

  // GET request
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  // POST request
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  // PUT request
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}/`, user);
  }

  // DELETE request
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}/`);
  }

  // upload image
  uploadImage(file: File): Observable<{ id: number; image_base64: string }> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ id: number; image_base64: string }>(
      `${this.apiUrl}/upload-image/`,
      formData,
    );
  }
}
