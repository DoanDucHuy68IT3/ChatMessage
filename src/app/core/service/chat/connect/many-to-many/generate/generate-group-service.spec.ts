import { TestBed } from '@angular/core/testing';

import { GenerateGroupService } from './generate-group-service';

describe('GenerateGroupService', () => {
  let service: GenerateGroupService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenerateGroupService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
