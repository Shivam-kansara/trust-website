import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChhandMandal } from './chhand-mandal';

describe('ChhandMandal', () => {
  let component: ChhandMandal;
  let fixture: ComponentFixture<ChhandMandal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChhandMandal],
    }).compileComponents();

    fixture = TestBed.createComponent(ChhandMandal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
