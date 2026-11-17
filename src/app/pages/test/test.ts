import { questions, options } from './text';
import { Component, ElementRef, inject, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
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
export class Test implements OnInit {
  constructor(private meta: Meta) {}

  ngOnInit(): void {
    this.meta.updateTag({
      name: 'description',
      content:
        'Realiza este test orientativo de altas capacidades (AACC) y explora rasgos de creatividad, aprendizaje y pensamiento. No sustituye una evaluación profesional.',
    });
  }

  public modalService = inject(ModalService);
  private fb = inject(FormBuilder);
  private el = inject(ElementRef);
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

  private scrollToFistError(): void {
    const firstInvalid: HTMLElement | null = this.el.nativeElement.querySelector(
      'input.ng-invalid, select.ng-invalid, textarea.ng-invalid, [formControlName].ng-invalid',
    );

    if (firstInvalid) {
      firstInvalid.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      firstInvalid.focus({ preventScroll: true });
    }
  }

  submitForm() {
    this.myForm.markAllAsTouched();
    if (this.myForm.invalid) {
      this.scrollToFistError();
      return;
    }
    const total = Object.values<number>(this.myForm.value).reduce((acc, curr) => acc + curr, 0);
    this.autoevaAACCresult.setResult(total);
    this.modalService.open();
  }
}
