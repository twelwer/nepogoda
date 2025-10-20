import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { FilterStateService } from 'src/app/core/services/filter-state.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
})
export class MainLayoutComponent {
  categories = ['breakfast', 'lunch', 'dinner'];
  currentDifficulty$: Observable<string>;

  constructor(private filterState: FilterStateService) {
    this.currentDifficulty$ = this.filterState.currentDifficulty$;
  }
}