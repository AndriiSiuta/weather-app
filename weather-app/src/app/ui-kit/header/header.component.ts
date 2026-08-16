import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FaIconLibrary} from '@fortawesome/angular-fontawesome';
import {fas} from '@fortawesome/free-solid-svg-icons';
import {far} from '@fortawesome/free-regular-svg-icons';
import {UnitStateService} from '@core/unit-state.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly unitStateService = inject(UnitStateService);
  unit$ = this.unitStateService.unit$;

  constructor(library: FaIconLibrary) {
    library.addIconPacks(fas, far);
  }

  toggleUnit(): void {
    this.unitStateService.toggleUnit();
  }
}
