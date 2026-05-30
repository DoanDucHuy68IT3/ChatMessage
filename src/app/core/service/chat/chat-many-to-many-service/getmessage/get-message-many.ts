import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GetMessageMany {

  constructor(private http: HttpClient) {}

  getMessages(conversationId: number) {

    console.log(
      `%cCall API getMessages conversationId=${conversationId}`,
      'color:#007bff;font-weight:bold;'
    );

    return this.http.get<any[]>(
      `${environment.API_GET_MESSAGES_GROUP}?conversationId=${conversationId}`
    );
  }
}