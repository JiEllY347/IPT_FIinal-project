import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MindfactPage } from './mindfact.page';

describe('MindfactPage', () => {
  let component: MindfactPage;
  let fixture: ComponentFixture<MindfactPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MindfactPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
