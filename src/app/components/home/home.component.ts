/*
* File: home.component.ts
* Author: Ewemor Martin
* Copyright: 2026, Ewemor Martin
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/ewemormartin/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
}