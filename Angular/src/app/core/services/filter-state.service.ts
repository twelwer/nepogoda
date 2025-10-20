import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FilterStateService {
  private difficultySubject = new BehaviorSubject<string>('all');

  public currentDifficulty$ = this.difficultySubject.asObservable();

  setDifficulty(difficulty: string) {
    this.difficultySubject.next(difficulty);
  }
}