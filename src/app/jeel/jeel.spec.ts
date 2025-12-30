import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jeel } from './jeel';

describe('Jeel', () => {
  let component: Jeel;
  let fixture: ComponentFixture<Jeel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jeel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jeel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
