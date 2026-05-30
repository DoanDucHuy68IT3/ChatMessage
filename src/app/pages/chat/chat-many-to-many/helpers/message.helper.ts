import { GetMessageMany } from '../../../../core/service/chat/chat-many-to-many-service/getmessage/get-message-many';
export function loadMessages(
  messageService: GetMessageMany,
  conversationId: number,
  callback: (messages: any[]) => void
): void {
  console.log(
    '%cLOAD OLD MESSAGES',
    'color:purple;font-weight:bold;'
  );
  messageService
    .getMessages(conversationId)
    .subscribe({
      next: (data: any[]) => {
        console.log(
          '%cOLD MESSAGES:',
          'color:green;font-weight:bold;',
          data
        );
        callback(data ?? []);
      },
      error: (err) => {
        console.error(
          '%cLOAD MESSAGE ERROR',
          'color:red;font-weight:bold;',
          err
        );
      }
    });
}