import { TestBed } from '@angular/core/testing';

import { FilldataService } from './filldata.service';

describe('FilldataService', () => {
  let service: FilldataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FilldataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
