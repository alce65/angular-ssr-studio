import { TestBed } from '@angular/core/testing';
import { StoresState } from './stores-state';

describe('StoresState', () => {
  let service: StoresState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StoresState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
