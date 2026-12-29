import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Educaciones } from './educaciones';

describe('Educaciones', () => {
  let component: Educaciones;
  let fixture: ComponentFixture<Educaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Educaciones],
    }).compileComponents();

    fixture = TestBed.createComponent(Educaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
