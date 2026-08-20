import { Injectable } from '@angular/core';
import { WeatherApiService } from '@core/weather-api.service';
import { IWeatherResponse, WeatherParams } from '@core/model';
import { Observable, shareReplay } from 'rxjs';

@Injectable()

export class WeatherStateService {
	private readonly cache = new Map<string, Observable<IWeatherResponse>>();

	constructor(
		private readonly weatherApiService: WeatherApiService
	) {
	}

	getWeatherState(params: WeatherParams) {
		const key = this.cacheKey(params);
		if (!this.cache.has(key)) {
			this.cache.set(
				key,
				this.weatherApiService.getWeatherByGeo(params).pipe(shareReplay(1)),
			);
		}
		return this.cache.get(key)!;
	}

	private cacheKey(params: WeatherParams): string {
		return `${params.latitude},${params.longitude}`;
	}
}
