import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutoevaAACCResult {
  autoevaAACCResult = signal<number>(0);

  setResult(result: number) {
    this.autoevaAACCResult.set(result);
  }
}
