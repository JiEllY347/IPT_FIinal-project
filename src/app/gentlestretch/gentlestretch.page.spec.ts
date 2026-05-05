import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GentlestretchPage } from './gentlestretch.page';

describe('GentlestretchPage', () => {
  let component: GentlestretchPage;
  let fixture: ComponentFixture<GentlestretchPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GentlestretchPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
