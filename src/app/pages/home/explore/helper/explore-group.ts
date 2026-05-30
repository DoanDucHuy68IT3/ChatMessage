import { GenerateGroupService } from '../../../../core/service/chat/chat-many-to-many-service/generate/generate-group-service';

export class ExploreGroup {

  static createGroup(
    groupService: GenerateGroupService,
    payload: any[]
  ) {
    return groupService.createGroup(payload);
  }

  static buildPayload(myId: number, selected: number[]) {
    return [
      { id: myId },
      ...selected.map(id => ({ id }))
    ];
  }

  static buildConversation(res: any, payload: any[]) {
    return {
      id: res?.id ?? res,
      title: 'New Group',
      members: payload
    };
  }
}