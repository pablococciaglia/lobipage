import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutoevaAACCResult {
  autoevaAACCResult = signal<number>(0);

  setResult(result: number) {
    console.log('Setting result in AutoevaAACCResult service:', result);
    this.autoevaAACCResult.set(result);
  }
}
