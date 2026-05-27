import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VanshHistory } from './vansh-history';

describe('VanshHistory', () => {
  let component: VanshHistory;
  let fixture: ComponentFixture<VanshHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VanshHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(VanshHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
