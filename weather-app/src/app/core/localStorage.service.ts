import {inject, Injectable} from '@angular/core';
import {LOCAL_STORAGE} from '@core/tokens';
import {IWeatherState, LS_KEY} from '@core/model';
import {BehaviorSubject} from 'rxjs';

@Injectable()
export class LocalStorageService {
  localStorage = inject(LOCAL_STORAGE);
  private readonly state$ = new BehaviorSubject<IWeatherState>(
    this.getItems(LS_KEY),
  );

  constructor() {}

  /**
   * Save item to local storage
   * @param val
   */
  saveItem(val: IWeatherState) {
    const lsState = this.getItems();
    const saved = {...val, saved: true};
    lsState[saved.user.login.uuid] = saved;
    const newState = Object.assign({}, lsState);
    this.persist(newState);
  }

  /**
   * Removes an item from the local storage and updates the state.
   *
   * @param {IWeatherState} val - The value representing the item to remove.
   *
   * @return {void}
   */
  removeItem(val: IWeatherState): void {
    const lsState = this.getItems();
    delete lsState[val.user.login.uuid];
    const newState = Object.assign({}, lsState);
    this.persist(newState);
  }

  /**
   * Get item from local storage.
   * Corrupted or missing payloads resolve to an empty state instead of throwing.
   * @param key
   */
  getItems(key: string = LS_KEY) {
    try {
      return JSON.parse(this.localStorage.getItem(key) || '{}');
    } catch {
      return {};
    }
  }

  get state() {
    return this.state$.asObservable();
  }

  private persist(newState: Record<string, IWeatherState>): void {
    try {
      this.localStorage.setItem(LS_KEY, JSON.stringify(newState));
    } finally {
      this.state$.next(newState as unknown as IWeatherState);
    }
  }
}
