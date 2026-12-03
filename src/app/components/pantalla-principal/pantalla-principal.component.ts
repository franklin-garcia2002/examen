import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-principal',
  templateUrl: './pantalla-principal.component.html',
  styleUrls: ['./pantalla-principal.component.scss'],
  standalone: false,
})
export class PantallaPrincipalComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {}

  irARegistro(): void {
    this.router.navigate(['/registro-curso']);
  }
}