import { AutoevaAACCResult } from '../../service/autoevaAACCResult';
import { Component, effect, inject, signal } from '@angular/core';
import { ModalService } from '../../service/modal.service';
import { FormTypes } from '../../interfaces/form.interface';
@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
})
export class Modal {
  autoevaAACCresult = inject(AutoevaAACCResult);
  private modalService = inject(ModalService);
  isOpen = signal<boolean>(false);
  result = signal<number>(0);

  constructor() {
    effect(() => {
      const result = this.autoevaAACCresult.autoevaAACCResult();
      const isOpen = this.modalService.isOpen();
      if (isOpen) {
        this.result.set(result);
        this.isOpen.set(true);
      } else {
        this.isOpen.set(false);
      }
    });
  }
  goToContactEvaluationForm() {}

  closeModal() {
    this.modalService.close();
  }
}
