import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-boton-guardar',
  templateUrl: './boton-guardar.component.html',
  styleUrls: ['./boton-guardar.component.scss'],
  standalone: false,
})
export class BotonGuardarComponent {
  @Input() deshabilitado = false;
  @Input() texto = 'Guardar';
  @Output() guardar = new EventEmitter<void>();

  onClick(): void {
    if (!this.deshabilitado) {
      this.guardar.emit();
    }
  }
}