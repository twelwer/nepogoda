import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Сервисы
import { RecipeService } from './core/services/recipe.service';
import { FilterStateService } from './core/services/filter-state.service';

// Компоненты
import { RecipeListComponent } from './features/recipe/recipe-list/recipe-list.component';
import { RecipeDetailComponent } from './features/recipe/recipe-detail/recipe-detail.component';
import { RecipeCardComponent } from './features/shared-ui/recipe-card/recipe-card.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { NotFoundComponent } from './layout/not-found/not-found.component';

@NgModule({
  declarations: [
    AppComponent,
    RecipeListComponent,
    RecipeDetailComponent,
    RecipeCardComponent,
    MainLayoutComponent,
    NotFoundComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [RecipeService, FilterStateService],
  bootstrap: [AppComponent],
})
export class AppModule {}