import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaMultiplicarmenu } from './tabla-multiplicarmenu';

describe('TablaMultiplicarmenu', () => {
  let component: TablaMultiplicarmenu;
  let fixture: ComponentFixture<TablaMultiplicarmenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TablaMultiplicarmenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaMultiplicarmenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
