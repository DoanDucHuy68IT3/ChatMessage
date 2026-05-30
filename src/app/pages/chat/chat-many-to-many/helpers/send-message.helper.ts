import { ConnectManyToManyService } from '../../../../core/service/chat/connect/many-to-many/connect-many-to-many-service';

export function sendMessageHelper(
  chatService: ConnectManyToManyService,
  conversationId: number,
  currentUserId: number,
  messageText: string
): boolean {

  if (!messageText.trim()) {

    console.error(
      '%cMESSAGE EMPTY',
      'color:red;font-weight:bold;'
    );

    return false;
  }

  const payload = {

    conversationId,

    senderId: currentUserId,

    message: messageText
  };

  console.log(
    '%cSEND PAYLOAD:',
    'color:green;font-weight:bold;',
    payload
  );

  chatService.sendMessage(payload);

  return true;
}