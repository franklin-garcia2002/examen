import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';

function duracionMayorA5(control: AbstractControl): ValidationErrors | null {
  if (control.value === null || control.value === '') {
    return null;
  }
  const horas = Number(control.value);
  if (Number.isNaN(horas)) {
    return { duracionInvalida: true };
  }
  return horas > 5 ? null : { duracionMenorIgual5: true };
}

@Component({
  selector: 'app-registro-curso',
  templateUrl: './registro-curso.page.html',
  styleUrls: ['./registro-curso.page.scss'],
  standalone: false,
})
export class RegistroCursoPage implements OnInit {
  cursoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.cursoForm = this.fb.group({
      nombreCurso: ['', [Validators.required, Validators.minLength(5)]],
      instructor: ['', [Validators.required]],
      duracionHoras: [null, [Validators.required, duracionMayorA5]],
      cuposDisponibles: [
        null,
        [Validators.required, Validators.pattern(/^[1-9]\d*$/)],
      ],
    });
  }

  ngOnInit(): void {}

  get f() {
    return this.cursoForm.controls;
  }

  guardarCurso(): void {
    if (this.cursoForm.invalid) {
      this.cursoForm.markAllAsTouched();
      console.warn('Formulario inválido. Estado de controles:', {
        nombreCurso: this.f['nombreCurso'].errors,
        instructor: this.f['instructor'].errors,
        duracionHoras: this.f['duracionHoras'].errors,
        cuposDisponibles: this.f['cuposDisponibles'].errors,
      });
      return;
    }

    const datosCurso = {
      nombreCurso: String(this.cursoForm.value.nombreCurso ?? '').trim(),
      instructor: String(this.cursoForm.value.instructor ?? '').trim(),
      duracionHoras: Number(this.cursoForm.value.duracionHoras),
      cuposDisponibles: Number(this.cursoForm.value.cuposDisponibles),
    };

    console.log('Información del curso registrado:', datosCurso);
    this.cursoForm.reset();
  }
}