import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LOCAL_STORAGE } from '@core/tokens';
import { TemperatureUnit, UNIT_LS_KEY } from '@core/model';

/**
 * Tracks the user's preferred temperature unit (Celsius/Fahrenheit) and
 * persists it to local storage so it survives a reload.
 */
@Injectable()
export class UnitStateService {
  private readonly localStorage = inject(LOCAL_STORAGE);
  private readonly unitSubject = new BehaviorSubject<TemperatureUnit>(
    this.readUnit(),
  );

  readonly unit$ = this.unitSubject.asObservable();

  toggleUnit(): void {
    const next: TemperatureUnit = this.unitSubject.value === 'C' ? 'F' : 'C';
    this.unitSubject.next(next);
    this.localStorage.setItem(UNIT_LS_KEY, next);
  }

  private readUnit(): TemperatureUnit {
    return this.localStorage.getItem(UNIT_LS_KEY) === 'F' ? 'F' : 'C';
  }
}
