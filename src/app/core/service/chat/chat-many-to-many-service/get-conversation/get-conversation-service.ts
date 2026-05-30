import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment }
from '../../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GetConversationService {

  constructor(
    private http: HttpClient
  ) {}
  // Two 2 API: GET USERS + GET MESSAGES
  getUsersGroup(conversationId: number) {
  console.log(
    `%cCall API getUsersGroup conversationId=${conversationId}`,
    'color:#007bff;font-weight:bold;'
  );
  return this.http.get<any[]>(
    `${environment.API_GET_USERS_GROUP}/${conversationId}/users`
  );
}
  getConversation(userId: number) {
    console.log(
      `%cCall API getConversation userId=${userId}`,
      'color:#007bff;font-weight:bold;'
    );
    return this.http.get<any[]>(
      `${environment.API_GET_CONVERSATION}/${userId}`

    );
  }
}