import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ForwardService {
  constructor(
    private httpClient: HttpClient
  ) {
        console.log("Conduct forward");
  }
  
  getUsers(
    currentUserId: number,
    chattingUserId: number
  ): Observable<any[]> {
    return this.httpClient.get<any[]>(
  
      `${environment.API_FORWARD}?currentUserId=${currentUserId}&chattingUserId=${chattingUserId}`
    );
  }
}