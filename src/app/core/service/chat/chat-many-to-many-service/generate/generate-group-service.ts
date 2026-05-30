import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GenerateGroupService {

  constructor(private http: HttpClient) {}

  createGroup(payload: any): Observable<any> {
    return this.http.post(
      environment.API_CREATE_GROUP,
      payload
    );
  }
}