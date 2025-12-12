import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SininhoComponent } from './sininho.component';

describe('SininhoComponent', () => {
  let component: SininhoComponent;
  let fixture: ComponentFixture<SininhoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SininhoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SininhoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
