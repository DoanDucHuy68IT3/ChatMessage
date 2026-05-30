import { TestBed } from '@angular/core/testing';

import { MessageActionsService } from './message-actions-service';

describe('MessageActionsService', () => {
  let service: MessageActionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageActionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
