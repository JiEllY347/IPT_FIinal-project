import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RelaxPage } from './relax.page';

describe('RelaxPage', () => {
  let component: RelaxPage;
  let fixture: ComponentFixture<RelaxPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RelaxPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
