import { TestBed } from '@angular/core/testing';
import { UnitStateService } from '@core/unit-state.service';
import { LOCAL_STORAGE } from '@core/tokens';
import { UNIT_LS_KEY } from '@core/model';

describe('UnitStateService', () => {
  let store: Record<string, string>;
  let localStorageMock: Pick<Storage, 'getItem' | 'setItem'>;

  beforeEach(() => {
    store = {};
    localStorageMock = {
      getItem: (key: string) => store[key] ?? null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
    };
  });

  function createService(): UnitStateService {
    TestBed.configureTestingModule({
      providers: [
        UnitStateService,
        { provide: LOCAL_STORAGE, useValue: localStorageMock },
      ],
    });
    return TestBed.inject(UnitStateService);
  }

  it('defaults to Celsius when nothing is stored', (done) => {
    createService().unit$.subscribe((unit) => {
      expect(unit).toBe('C');
      done();
    });
  });

  it('toggles between C and F and persists the choice', (done) => {
    const service = createService();
    service.toggleUnit();

    service.unit$.subscribe((unit) => {
      expect(unit).toBe('F');
      expect(store[UNIT_LS_KEY]).toBe('F');
      done();
    });
  });

  it('restores a previously persisted unit', (done) => {
    store[UNIT_LS_KEY] = 'F';

    createService().unit$.subscribe((unit) => {
      expect(unit).toBe('F');
      done();
    });
  });
});
