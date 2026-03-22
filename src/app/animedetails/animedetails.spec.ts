import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Animedetails } from './animedetails';

describe('Animedetails', () => {
  let component: Animedetails;
  let fixture: ComponentFixture<Animedetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Animedetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Animedetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
