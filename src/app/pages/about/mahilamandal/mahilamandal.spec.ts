import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mahilamandal } from './mahilamandal';

describe('Mahilamandal', () => {
  let component: Mahilamandal;
  let fixture: ComponentFixture<Mahilamandal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mahilamandal],
    }).compileComponents();

    fixture = TestBed.createComponent(Mahilamandal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
