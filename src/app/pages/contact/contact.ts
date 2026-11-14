import { Component, signal, OnInit, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Title } from '../../components/title/title';
import { FormTypes } from '../../interfaces/form.interface';
import { EvaluationForm } from '../../components/evaluation-form/evaluation-form';
import { TherapyForm } from '../../components/therapy-form/therapy-form';
import { AutoevaAACCResult } from '../../service/autoevaAACCResult';

@Component({
  selector: 'app-contact',
  imports: [Title, EvaluationForm, TherapyForm],
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  constructor(private meta: Meta) {}
  private result = inject(AutoevaAACCResult);

  ngOnInit(): void {
    if (this.result.autoevaAACCResult()) {
      this.form.set(FormTypes.EVALUATION);
    }

    this.meta.updateTag({
      name: 'description',
      content:
        'Contacta con nuestro equipo para solicitar orientación, asesoramiento o atención profesional. Reserva una consulta y obtén información sobre terapias para TEA, TDAH, AACC y acompañamiento especializado.',
    });
  }
  formtypes: typeof FormTypes = FormTypes;
  form = signal<FormTypes | null>(null);

  openEvaluationForm(formtypes: FormTypes) {
    this.form.set(formtypes);
  }
}
