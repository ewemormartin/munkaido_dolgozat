/*
* File: app.ts
* Author: Ewemor Martin
* Copyright: 2026, Ewemor Martin
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/ewemormartin/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Munkaidő Naplózó';
}