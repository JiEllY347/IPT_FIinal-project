import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BedtimestoriesPage } from './bedtimestories.page';

describe('BedtimestoriesPage', () => {
  let component: BedtimestoriesPage;
  let fixture: ComponentFixture<BedtimestoriesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BedtimestoriesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
