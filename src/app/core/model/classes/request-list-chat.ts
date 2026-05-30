// Tạo interface để hứng dữ liệu từ Backend
export interface MessagesEntity {
  id?: number;
  senderId: number;
  receiverId: number;
  content: string;
  timestamp: string;
}

export class RequestListChat {
  id_user: number = 0;
  id_receiver: number = 0;
  name_receiver: string = '';
  name_user: string = '';
  messages: MessagesEntity[] = []; 
}