import { ConnectManyToManyService } from '../../../../core/service/chat/connect/many-to-many/connect-many-to-many-service';

export function connectSocket(
  chatService: ConnectManyToManyService,
  conversationId: number,
  onMessage: (msg: any) => void

): void {

  console.log(
    '%cCONNECT SOCKET',
    'color:orange;font-weight:bold;'
  );

  console.log(
    '%cCONVERSATION ID:',
    'color:blue;font-weight:bold;',
    conversationId
  );

  chatService.connect(

    conversationId,

    (msg) => {

      console.log(
        '%cNEW SOCKET MESSAGE:',
        'color:green;font-weight:bold;',
        msg
      );

      onMessage(msg);
    }
  );
}