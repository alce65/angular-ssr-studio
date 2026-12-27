import { TestBed } from '@angular/core/testing';
import { StoresRepo } from './stores-repo';

describe('StoresRepo', () => {
  let service: StoresRepo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StoresRepo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
