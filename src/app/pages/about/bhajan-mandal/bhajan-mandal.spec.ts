import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BhajanMandal } from './bhajan-mandal';

describe('BhajanMandal', () => {
  let component: BhajanMandal;
  let fixture: ComponentFixture<BhajanMandal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BhajanMandal],
    }).compileComponents();

    fixture = TestBed.createComponent(BhajanMandal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
