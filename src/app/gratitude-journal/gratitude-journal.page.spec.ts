import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GratitudeJournalPage } from './gratitude-journal.page';

describe('GratitudeJournalPage', () => {
  let component: GratitudeJournalPage;
  let fixture: ComponentFixture<GratitudeJournalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GratitudeJournalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
