import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrainDumpPage } from './brain-dump.page';

describe('BrainDumpPage', () => {
  let component: BrainDumpPage;
  let fixture: ComponentFixture<BrainDumpPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BrainDumpPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
