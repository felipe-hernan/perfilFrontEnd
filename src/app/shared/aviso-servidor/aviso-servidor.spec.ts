import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvisoServidor } from './aviso-servidor';

describe('AvisoServidor', () => {
  let component: AvisoServidor;
  let fixture: ComponentFixture<AvisoServidor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvisoServidor],
    }).compileComponents();

    fixture = TestBed.createComponent(AvisoServidor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
