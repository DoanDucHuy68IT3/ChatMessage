import { ChatOneToOneService } from '../../../../core/service/chat/chat-one-to-one-service/chat-one-to-one-service';

export class ExploreChat {

  static openChat(
    chatService: ChatOneToOneService,
    userId: number,
    receiverId: number
  ) {
    return chatService.getListChatOneToOne(userId, receiverId);
  }

  static buildRequest(currentUser: any, user: any) {
    return {
      id_user: currentUser.id,
      id_receiver: user.id,
      name_user: currentUser.name,
      name_receiver: user.name,
      messages: []
    };
  }
}