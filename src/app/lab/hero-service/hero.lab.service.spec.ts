import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HeroServiceForLab } from './hero.lab.service';

describe("hero service (for lab) http testing:", () => {
  let httpTesting: HttpTestingController;
  let service: HeroServiceForLab;
  const heroesUrl = 'http://localhost:3000/heroes';
  let fakeHero = { id: 1, name: 'Super Man', strength: 20 };
  let updatedHero = { id: 1, name: 'Super Man Updated', strength: 30 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    service = TestBed.inject(HeroServiceForLab);
  });

  afterEach(() => {
    
    httpTesting.verify();
  });

  it("should make a GET request to fetch hero by id and emit the returned hero", () => {
 
    service.getHero(fakeHero.id).subscribe({
      next: (data) => {
        expect(data).toEqual(fakeHero);
        expect(data.id).toBe(fakeHero.id);
        expect(data.name).toBe(fakeHero.name);
      }
    });

    // Expect exactly one GET request to the correct URL
    const testRequest = httpTesting.expectOne(`${heroesUrl}/${fakeHero.id}`);
    expect(testRequest.request.method).toBe('GET');

    // Simulate the server response
    testRequest.flush(fakeHero);
  });

  it("should make a PUT request to update a hero and emit the updated hero", () => {
    // Call updateHero with the updated hero object
    service.updateHero(updatedHero).subscribe({
      next: (data) => {
        // The emitted result should match the updated hero
        expect(data).toEqual(updatedHero);
        expect(data.name).toBe(updatedHero.name);
        expect(data.strength).toBe(updatedHero.strength);
      }
    });

    // Expect exactly one PUT request to the correct URL
    const testRequest = httpTesting.expectOne(`${heroesUrl}/${updatedHero.id}`);
    expect(testRequest.request.method).toBe('PUT');

    // Verify the request body contains the updated hero
    expect(testRequest.request.body).toEqual(updatedHero);

    // Verify Content-Type header
    expect(testRequest.request.headers.get('Content-Type')).toBe('application/json');

    // Simulate the server response
    testRequest.flush(updatedHero);
  });
});
