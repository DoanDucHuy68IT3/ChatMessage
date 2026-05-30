import { TestBed } from '@angular/core/testing';
import { ConnectOneToOneService } from './connect-one-to-one-service';

describe('ConnectOneToOneService', () => {
  let service: ConnectOneToOneService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConnectOneToOneService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
