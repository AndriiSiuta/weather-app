import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WEATHER_API_URL } from '@core/tokens';
import { IWeatherResponse, WeatherParams } from '@core/model';

@Injectable()
export class WeatherApiService {
	weatherApiUrl = inject(WEATHER_API_URL);

	constructor(
		private readonly http: HttpClient
	) {
	}

	getWeatherByGeo(params: WeatherParams): Observable<IWeatherResponse> {
		// Build the query with HttpParams instead of manual interpolation —
		// the previous template literal glued a stray "180" onto longitude
		// (`...&longitude=${params.longitude}180&...`), corrupting the value.
		const query = new HttpParams()
			.set('latitude', params.latitude)
			.set('longitude', params.longitude)
			.set('current_weather', true)
			.set('hourly', 'temperature_2m');

		return this.http.get<IWeatherResponse>(this.weatherApiUrl, { params: query });
	}
}
