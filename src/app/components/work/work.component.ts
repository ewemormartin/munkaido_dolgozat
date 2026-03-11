/*
* File: work.component.ts
* Author: Ewemor Martin
* Copyright: 2026, Ewemor Martin
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/ewemormartin/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './work.component.html'
})
export class WorkComponent {
  workForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.workForm = this.fb.group({
      projectName: ['', [Validators.required, Validators.minLength(3)]],
      workDate: ['', [Validators.required, this.dateValidator]],
      workHours: ['', [Validators.required, Validators.min(0.5), Validators.max(12)]],
      description: ['', [Validators.required, Validators.maxLength(30)]]
    });
  }

  dateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const selected = new Date(control.value);
    const now = new Date();
    now.setHours(23, 59, 59, 999);
    return selected > now ? { futureDate: true } : null;
  }

  onSave() {
    if (this.workForm.valid) {
      console.log('Rögzített adatok:', this.workForm.value);
      alert("Munkaidő sikeresen elmentve!");
      this.workForm.reset();
    }
  }
}