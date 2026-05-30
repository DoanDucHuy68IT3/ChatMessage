import { TestBed } from '@angular/core/testing';

import { ChatOneToOneService } from './chat-one-to-one-service';

describe('ChatOneToOneService', () => {
  let service: ChatOneToOneService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChatOneToOneService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
