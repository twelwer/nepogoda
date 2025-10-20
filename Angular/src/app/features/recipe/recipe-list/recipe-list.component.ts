import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Recipe } from 'src/app/core/models/recipe.model';
import { FilterStateService } from 'src/app/core/services/filter-state.service';
import { RecipeService } from 'src/app/core/services/recipe.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.scss'],
})
export class RecipeListComponent implements OnInit {
  recipes$!: Observable<Recipe[]>;
  currentCategory: string = 'breakfast';
  currentDifficulty: string = 'all';
  difficulties = ['all', 'easy', 'medium']; 

  constructor(
    private route: ActivatedRoute,
    private recipeService: RecipeService,
    private filterState: FilterStateService
  ) {}

  ngOnInit(): void {
    this.recipes$ = this.route.params.pipe(
      switchMap((params) => {
        this.currentCategory = params['category'];
        this.currentDifficulty = params['difficulty'];
        this.filterState.setDifficulty(this.currentDifficulty);

        return this.recipeService.getFilteredRecipes(
          this.currentCategory,
          this.currentDifficulty
        );
      })
    );
  }
}