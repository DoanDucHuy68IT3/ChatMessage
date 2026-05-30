import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FindUsersService {
  constructor(private httpClient: HttpClient) {
    console.log('Constructor FindUsersService is used');
  }
  searchUsers(keyword: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${environment.API_FIND_USERS}?keyword=${keyword}`
    );
  }
}