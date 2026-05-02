import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Status } from './status';

describe('Status component', () => {
  let component: Status;
  let fixture: ComponentFixture<Status>;
  let btnEl: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Status],
    }).compileComponents();

    fixture = TestBed.createComponent(Status);
    component = fixture.componentInstance;
    fixture.detectChanges();

   
    btnEl = fixture.nativeElement.querySelector('#statusBtn');
  });

  it('should render initial status as " 0" and button not liked', () => {
  
    expect(component.status()).toBe(0);
    expect(component.isLiked()).toBe(false);

    expect(btnEl.classList.contains('liked')).toBeFalsy();


    expect(btnEl.textContent).toContain('♥');
    expect(btnEl.textContent).toContain('0');
  });

  it('should increment status to 1 and mark button as liked when clicked once', () => {
    
    btnEl.click();
    fixture.detectChanges();

   
    expect(component.isLiked()).toBe(true);
    expect(component.status()).toBe(1);

  
    expect(btnEl.classList.contains('liked')).toBeTruthy();

    
    expect(btnEl.textContent).toContain('1');
  });

  it('should decrement status back to 0 and remove liked class when clicked twice', () => {
   
    btnEl.click();
    fixture.detectChanges();

    btnEl.click();
    fixture.detectChanges();

    expect(component.isLiked()).toBe(false);
    expect(component.status()).toBe(0);

    expect(btnEl.classList.contains('liked')).toBeFalsy();

    
    expect(btnEl.textContent).toContain('0');
  });
});
