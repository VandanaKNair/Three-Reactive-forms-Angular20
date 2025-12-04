import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabsShell } from './tabs-shell';

describe('TabsShell', () => {
  let component: TabsShell;
  let fixture: ComponentFixture<TabsShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsShell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabsShell);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
