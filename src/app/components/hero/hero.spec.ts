import { ComponentFixture, TestBed } from "@angular/core/testing";
import {Hero} from "./hero"
import { By } from "@angular/platform-browser";
describe('hero component:', () => {
  let component:Hero
  let fixture: ComponentFixture<Hero>
  beforeEach(()=>{
 
    TestBed.configureTestingModule({
      imports:[Hero]
    })
    
     fixture=TestBed.createComponent(Hero)
   
     component= fixture.componentInstance
  })
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it("should render hero",async ()=>{
    component.hero={id:10,name:"super man",strength:20}
   await fixture.whenStable()
    //access DOM (span)
   let span= fixture.debugElement.query( By.css(".badge") )
    expect(span.nativeElement.textContent).toBe("10")
    let div=fixture.nativeElement.querySelector("div") 
     expect(div.textContent).toContain("super man")
  })
});
