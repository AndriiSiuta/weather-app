import {Injectable} from '@angular/core';
import {catchError, map, Observable, of, timeout, TimeoutError} from 'rxjs';
import {WeatherApiService} from '@core/weather-api.service';
import {
  WEATHER_LOOKUP_TIMEOUT_MS,
  WeatherLookup,
  WeatherParams,
} from '@core/model';

@Injectable()
export class WeatherStateService {
  constructor(private readonly weatherApiService: WeatherApiService) {}

  /**
   * Resolves to a `WeatherLookup` instead of erroring. The dashboard combines
   * one lookup per user with `toArray()`, which never emits if any source
   * errors — so a single failed request used to cost every card on the page.
   */
  getWeatherState(params: WeatherParams): Observable<WeatherLookup> {
    return this.weatherApiService.getWeatherByGeo(params).pipe(
      timeout(WEATHER_LOOKUP_TIMEOUT_MS),
      map((weather): WeatherLookup => ({status: 'ok', weather})),
      catchError((error: unknown) =>
        of<WeatherLookup>({
          status: 'failed',
          reason: error instanceof TimeoutError ? 'timeout' : 'network',
        }),
      ),
    );
  }
}
