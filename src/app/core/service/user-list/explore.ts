import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { API } from '../../enum/Api';
import { Observable } from 'rxjs';
import { UserDTO } from '../../model/classes/user.class';
import id from '@angular/common/locales/extra/id';

@Injectable({
  providedIn: 'root',
})
export class ExploreService {

  constructor(private httpClient: HttpClient) {
    console.log("%cExploreService initialized", "color: #ff00c8; font-weight: bold;");
  }

  getListUser(userId: string): Observable<UserDTO[]> {
    console.log("%cCall API getListUser", "color: #007bff; font-weight: bold;");

    return this.httpClient.get<UserDTO[]>(
       `${environment.API_PAGE}${API.GET_LIST_USERS}?id=${userId}`
    );
  }
}