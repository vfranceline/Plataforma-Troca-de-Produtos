import { TestBed } from '@angular/core/testing';
import { AvaliacaoStateService } from './avaliacao-state.service';

describe('AvaliacaoStateService', () => {
  let service: AvaliacaoStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvaliacaoStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
