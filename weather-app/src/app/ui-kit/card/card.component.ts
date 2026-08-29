import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import {
  IUser,
  IWeatherResponse,
  IWeatherState,
  WeatherCodeToIconMap,
} from '@core/model';
import {FaIconLibrary} from '@fortawesome/angular-fontawesome';
import {fas} from '@fortawesome/free-solid-svg-icons';
import {far} from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  @Input()
  weatherState!: IWeatherState;

  @Input()
  lsState!: IWeatherState | null;

  @Input()
  showMap = true;

  @Output()
  saveUserClick = new EventEmitter<IWeatherState>();

  @Output()
  removeUserClick = new EventEmitter<IWeatherState>();

  @Output()
  showLocationClick = new EventEmitter<IWeatherState>();

  get saved(): boolean {
    return this.lsState?.saved || false;
  }

  get user(): IUser {
    return this.weatherState.user;
  }

  get weather(): IWeatherResponse | null {
    return this.weatherState.weather;
  }

  get hasWeather(): boolean {
    return this.weatherState.weather !== null;
  }

  get lowestTemp(): number | null {
    const weather = this.weatherState.weather;
    return weather ? Math.min(...weather.hourly.temperature_2m) : null;
  }

  get highestTemp(): number | null {
    const weather = this.weatherState.weather;
    return weather ? Math.max(...weather.hourly.temperature_2m) : null;
  }

  get iconClass() {
    const weather = this.weatherState.weather;
    if (!weather) {
      return 'cloud';
    }

    return (
      WeatherCodeToIconMap.get(weather.current_weather.weathercode) || 'sun'
    );
  }

  saveUser() {
    this.saveUserClick.emit(this.weatherState);
  }

  removeUser() {
    this.removeUserClick.emit(this.weatherState);
  }

  showLocation(): void {
    this.showLocationClick.next(this.weatherState);
  }

  constructor(library: FaIconLibrary) {
    library.addIconPacks(fas, far);
  }
}
