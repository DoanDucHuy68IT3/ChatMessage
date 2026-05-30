import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ChatOneToOneService {

  constructor(private http: HttpClient) {}

  getListChatOneToOne(
    id_user: number,
    id_receiver: number
  ): Observable<any[]> {

    console.log(
      `%cCall API getListChatOneToOne with id_user:${id_user}andid_receiver:${id_receiver}`,
      'color: #007bff; font-weight: bold;'
    );

    return this.http.get<any[]>(
      `${environment.API_CHAT}?id1=${id_user}&id2=${id_receiver}`
    );
  }
}