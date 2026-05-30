import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GetListGroupService {
  constructor(private http: HttpClient) {}
  getListGroups(myId : number): Observable<any> {
    console.log('%cCall API Observable getListGroups', 'color: #007bff; font-weight: bold;');
    return this.http.get(
    `${environment.API_GET_LIST_GROUP}?myId=${myId}`
    );
  }
}
