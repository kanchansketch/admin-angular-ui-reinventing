import { TestBed } from '@angular/core/testing';

import { CodingServiceService } from './coding-service.service';

describe('CodingServiceService', () => {
  let service: CodingServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CodingServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
