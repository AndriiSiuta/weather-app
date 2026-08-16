import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { UiKitModule } from '@ui-kit/ui-kit.module';
import { UnitStateService } from '@core/unit-state.service';
import { LOCAL_STORAGE } from '@core/tokens';

// Rewritten: the previous spec asserted an `app.title` property and a
// `.content span` element that don't exist on this app anymore — it was
// unmodified `ng new` boilerplate that failed to compile against the real
// AppComponent/template.
describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, UiKitModule],
      declarations: [AppComponent],
      providers: [
        UnitStateService,
        {
          provide: LOCAL_STORAGE,
          useValue: { getItem: () => null, setItem: () => {} },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the header and a router outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });
});
