import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DobleComponent } from './doble-component';

describe('DobleComponent', () => {
  let component: DobleComponent;
  let fixture: ComponentFixture<DobleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DobleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DobleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
