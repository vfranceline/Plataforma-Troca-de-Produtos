import { TestBed } from '@angular/core/testing';

import { HistoricoTrocasService } from './historico-trocas.service';

describe('HistoricoTrocasService', () => {
  let service: HistoricoTrocasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoricoTrocasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
