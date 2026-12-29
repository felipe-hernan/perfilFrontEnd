import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CirculoPorcentaje } from './circulo-porcentaje';

describe('CirculoPorcentaje', () => {
  let component: CirculoPorcentaje;
  let fixture: ComponentFixture<CirculoPorcentaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CirculoPorcentaje],
    }).compileComponents();

    fixture = TestBed.createComponent(CirculoPorcentaje);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
