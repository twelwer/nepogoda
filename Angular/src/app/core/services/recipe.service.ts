import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Recipe, RecipeResponse } from '../models/recipe.model';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private apiUrl = 'https://dummyjson.com/recipes?limit=50';

  private allRecipes$: Observable<Recipe[]> = this.http
    .get<RecipeResponse>(this.apiUrl)
    .pipe(
      map((response) => response.recipes),
      shareReplay(1) 
    );

  constructor(private http: HttpClient) {}

  getFilteredRecipes(
    category: string,
    difficulty: string
  ): Observable<Recipe[]> {
    return this.allRecipes$.pipe(
      map((recipes) => {
        const normalizedCategory =
          category.charAt(0).toUpperCase() + category.slice(1);

        let filtered = recipes.filter((r) =>
          r.mealType.includes(normalizedCategory)
        );

        if (difficulty !== 'all') {

          const normalizedDifficulty =
            difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
          filtered = filtered.filter(
            (r) => r.difficulty === normalizedDifficulty
          );
        }

        return filtered;
      })
    );
  }

  getRecipeById(id: string): Observable<Recipe> {
    return this.http.get<Recipe>(`https://dummyjson.com/recipes/${id}`);
  }
}