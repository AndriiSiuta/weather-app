import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { WeatherApiService } from '@core/weather-api.service';
import { WEATHER_API_URL } from '@core/tokens';

describe('WeatherApiService', () => {
  const apiUrl = 'https://api.open-meteo.com/v1/forecast';
  let service: WeatherApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        WeatherApiService,
        { provide: WEATHER_API_URL, useValue: apiUrl },
      ],
    });

    service = TestBed.inject(WeatherApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('sends latitude and longitude as distinct, unmangled params', () => {
    service
      .getWeatherByGeo({ latitude: 50.45, longitude: 30.523 })
      .subscribe();

    const req = httpMock.expectOne((r) => r.url === apiUrl);

    // Regression check: the previous implementation glued a stray "180"
    // directly onto the longitude value via string interpolation.
    expect(req.request.params.get('latitude')).toBe('50.45');
    expect(req.request.params.get('longitude')).toBe('30.523');
    expect(req.request.params.get('current_weather')).toBe('true');
    expect(req.request.params.get('hourly')).toBe('temperature_2m');

    req.flush({});
  });
});
