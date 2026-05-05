import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FocusTimerPage } from './focus-timer.page';

describe('FocusTimerPage', () => {
  let component: FocusTimerPage;
  let fixture: ComponentFixture<FocusTimerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FocusTimerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
