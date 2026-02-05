import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightsToScheduleComponent } from './flights-to-schedule.component';

describe('FlightsToScheduleComponent', () => {
  let component: FlightsToScheduleComponent;
  let fixture: ComponentFixture<FlightsToScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FlightsToScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightsToScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
