
import { GetConversationService } from '../../../../core/service/chat/chat-many-to-many-service/get-conversation/get-conversation-service';
export function loadUsersGroup(

  usersGroupService: GetConversationService,

  conversationId: number,

  callback: (users: any[]) => void

): void {

  console.log(
    '%cLOAD USERS GROUP',
    'color:orange;font-weight:bold;'
  );

  console.log(
    '%cCONVERSATION ID:',
    'color:blue;font-weight:bold;',
    conversationId
  );

  usersGroupService
    .getUsersGroup(conversationId)
    .subscribe({

      next: (users: any[]) => {

        console.log(
          '%cGROUP USERS:',
          'color:green;font-weight:bold;',
          users
        );

        callback(users ?? []);
      },

      error: (err) => {

        console.error(
          '%cLOAD USERS GROUP ERROR',
          'color:red;font-weight:bold;',
          err
        );
      }
    });
}