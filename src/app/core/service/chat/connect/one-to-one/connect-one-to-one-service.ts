import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import { Address } from './address';

@Injectable({
  providedIn: 'root',
})
export class ConnectOneToOneService {
  private client?: Client;
  private connected = false;

  // Cần truyền userId vào đây
  connect(userId: number, onMessage?: (msg: any) => void) {
    if (this.connected) return;

    this.client = new Client({
      brokerURL: Address.API_CHAT_SOCKET_SERVICE,
      reconnectDelay: 5000,
      debug: (str) => console.log('%c[STOMP] ' + str, 'color:#00bcd4'),
    });

    this.client.onConnect = () => {
      console.log('%cCONNECTED AS USER: ' + userId, 'color:green;font-weight:bold;');
      this.connected = true;

      // Path important: /user/{userId}/queue/messages
      const destination = `${Address.API_USER_SUBSCRIBE_PREFIX}/${userId}${Address.API_SUBSCRIBE_QUEUE}`;

      this.client?.subscribe(destination, (message) => {
        console.log('%cRAW', 'color:gray;', message.body);
        let data;
        try {
          data = JSON.parse(message.body);
        } catch {
          data = { message: message.body };
        }
        console.log('%cRECEIVED 1-1', 'color:purple;font-weight:bold;', data);
        onMessage?.(data);
      });
    };

    
    this.client.activate();
  }
  sendMessage(payload: any) {
    if (!this.client || !this.connected) {
      console.warn('NOT CONNECTED');
      return;
    }


    this.client.publish({
      destination: Address.API_SEND_MESSAGE,
      body: JSON.stringify(payload),
    });
  }

  disconnect() {
    this.client?.deactivate();
    this.connected = false;
  }
}