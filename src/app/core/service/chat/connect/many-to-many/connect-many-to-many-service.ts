import { Injectable } from '@angular/core';
import { Client, StompSubscription } from '@stomp/stompjs';
import { Address } from './address';

@Injectable({
  providedIn: 'root',
})
export class ConnectManyToManyService {
  private client?: Client;
  private connected = false;
  private currentSubscription?: StompSubscription;

  connect(conversationId: number, onMessage?: (msg: any) => void) {
    // 1. Dọn dẹp tuyệt đối kết nối cũ trước khi tạo cái mới
    this.disconnect();

    this.client = new Client({
      brokerURL: Address.API_CHAT_SOCKET_SERVICE,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      debug: (str) => console.log('[STOMP-GROUP]', str),
    });

    this.client.onConnect = () => {
      this.connected = true;
      console.log(`%c[SOCKET] Joined Group: ${conversationId}`, 'color:cyan; font-weight:bold');

      // 2. Chỉ lắng nghe đúng Topic của Group này
      const destination = `${Address.API_TOPIC_PREFIX}/${conversationId}`;

      this.currentSubscription = this.client?.subscribe(destination, (message) => {
        try {
          const data = JSON.parse(message.body);
          // Gửi dữ liệu về Component xử lý
          onMessage?.(data);
        } catch (e) {
          console.error('JSON PARSE ERROR:', e);
        }
      });
    };

    this.client.activate();
  }

  sendMessage(payload: any) {
    if (!this.client?.connected) {
      console.error('STOMP NOT CONNECTED');
      return;
    }

    this.client.publish({
      destination: Address.API_SEND_MESSAGE_ROOM,
      body: JSON.stringify(payload),
    });
  }

  disconnect() {
    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
      this.currentSubscription = undefined;
    }
    if (this.client) {
      this.client.deactivate();
      this.client = undefined;
    }
    this.connected = false;
    console.log('%c[SOCKET] Left Group & Cleaned up', 'color:red');
  }
}