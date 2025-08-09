import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicControl } from './dynamic-control';

describe('DynamicControl', () => {
  let component: DynamicControl;
  let fixture: ComponentFixture<DynamicControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicControl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicControl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
