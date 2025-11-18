import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuposComponent } from './cupos.component';

describe('CuposComponent', () => {
  let component: CuposComponent;
  let fixture: ComponentFixture<CuposComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuposComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CuposComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
