import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {WeatherStateService} from '@core/weather-state.service';
import {UserStateService} from '@core/user-state.service';
import {from, map, mergeMap, Observable, switchMap, toArray} from 'rxjs';
import {IWeatherState, WEATHER_FANOUT_CONCURRENCY} from '@core/model';
import {LocalStorageService} from '@core/localStorage.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-dashboard-container',
  templateUrl: './dashboard-container.component.html',
  styleUrls: ['./dashboard-container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardContainerComponent implements OnInit {
  weatherStateService = inject(WeatherStateService);
  userStateService = inject(UserStateService);
  lsService = inject(LocalStorageService);
  router = inject(Router);
  state$!: Observable<IWeatherState[]>;
  bhState$ = this.lsService.state;

  ngOnInit() {
    this.state$ = this.userStateService.getUserState().pipe(
      switchMap((users) => from(users)),
      mergeMap(
        (user) =>
          this.weatherStateService
            .getWeatherState({
              longitude: +user.location.coordinates.longitude,
              latitude: +user.location.coordinates.latitude,
            })
            .pipe(
              map((lookup) => ({
                user: user,
                weather: lookup.status === 'ok' ? lookup.weather : null,
                saved: false,
              })),
            ),
        WEATHER_FANOUT_CONCURRENCY,
      ),
      toArray(),
    );
  }

  handleLocation(state: IWeatherState) {
    if (!state.weather) {
      return;
    }

    this.router.navigate(['map-layer'], {
      queryParams: {
        lat: state.weather.latitude,
        lon: state.weather.longitude,
        userPicture: encodeURIComponent(JSON.stringify(state.user.picture)),
      },
    });
  }

  handleSave(state: IWeatherState) {
    this.lsService.saveItem(state);
  }

  handleRemove($event: IWeatherState) {
    this.lsService.removeItem($event);
  }
}
