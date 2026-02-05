import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFlightScheduleComponent } from './add-schedule.component';

describe('AddScheduleComponent', () => {
  let component: AddFlightScheduleComponent;
  let fixture: ComponentFixture<AddFlightScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddFlightScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddFlightScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
