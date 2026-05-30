import { TestBed } from '@angular/core/testing';

import { GetListGroupService } from './get-list-group-service';

describe('GetListGroupService', () => {
  let service: GetListGroupService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetListGroupService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
