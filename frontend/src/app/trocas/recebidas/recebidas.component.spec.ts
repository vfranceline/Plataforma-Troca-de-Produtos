import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecebidasComponent } from './recebidas.component';

describe('RecebidasComponent', () => {
  let component: RecebidasComponent;
  let fixture: ComponentFixture<RecebidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecebidasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecebidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
