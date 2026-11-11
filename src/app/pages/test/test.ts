import { questions, options } from './text';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../utils/form-utils';
import { InputRadio } from '../../form-components/input-radio/input-radio';
import { AutoevaAACCResult } from '../../service/autoevaAACCResult';
import { ModalService } from '../../service/modal.service';
import { Modal } from '../../components/modal/modal';

@Component({
  selector: 'app-test',
  imports: [ReactiveFormsModule, InputRadio, Modal],
  templateUrl: './test.html',
})
export class Test {
  public modalService = inject(ModalService);
  private fb = inject(FormBuilder);
  autoevaAACCresult = inject(AutoevaAACCResult);
  formUtils = FormUtils;
  questions = questions;
  options = options;
  myForm: FormGroup = this.fb.group(
    Object.fromEntries(
      this.questions
        .filter((q) => q.id)
        .map((q) => [
          q.id,
          [
            null,
            [
              Validators.required,
              Validators.min(1),
              Validators.max(5),
              Validators.pattern(this.formUtils.onlyNumbersPattern),
            ],
          ],
        ]),
    ),
  );

  submitForm() {
    this.myForm.markAllAsTouched();
    if (this.myForm.invalid) {
      return;
    }
    const total = Object.values<number>(this.myForm.value).reduce((acc, curr) => acc + curr, 0);
    this.autoevaAACCresult.setResult(total);
    this.modalService.open();
  }
}
