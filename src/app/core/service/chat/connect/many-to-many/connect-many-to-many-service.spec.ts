import { TestBed } from '@angular/core/testing';

import { ConnectManyToManyService } from './connect-many-to-many-service';

describe('ConnectManyToManyService', () => {
  let service: ConnectManyToManyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConnectManyToManyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
