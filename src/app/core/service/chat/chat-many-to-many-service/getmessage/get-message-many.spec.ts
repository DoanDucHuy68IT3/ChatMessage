import { TestBed } from '@angular/core/testing';

import { GetMessageMany } from './get-message-many';

describe('GetMessageMany', () => {
  let service: GetMessageMany;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetMessageMany);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
