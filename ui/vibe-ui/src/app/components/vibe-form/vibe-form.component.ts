// path: vibe-demo/ui/vibe-ui/src/app/components/vibe-form/vibe-form.component.ts
import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { VibeService } from '../../services/vibe.service';
import { Vibe } from '../../models/vibe';

@Component({
  selector: 'app-vibe-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Vibe</h2>
    <form [formGroup]="vibeForm" (ngSubmit)="onSubmit()">
      <mat-dialog-content>
        <mat-form-field appearance="fill">
          <mat-label>Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="date" required>
          <mat-hint>MM/DD/YYYY</mat-hint>
          <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>Rating</mat-label>
          <mat-select formControlName="rating" required>
            <mat-option value="1">1 - Very Bad</mat-option>
            <mat-option value="2">2 - Bad</mat-option>
            <mat-option value="3">3 - Okay</mat-option>
            <mat-option value="4">4 - Good</mat-option>
            <mat-option value="5">5 - Excellent</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>Note (optional)</mat-label>
          <textarea matInput rows="3" formControlName="note" placeholder="How was your day?"></textarea>
        </mat-form-field>
      </mat-dialog-content>
      
      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="vibeForm.invalid">
          {{ data ? 'Update' : 'Create' }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styleUrls: ['./vibe-form.component.scss']
})
export class VibeFormComponent {
  vibeForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private vibeService: VibeService,
    public dialogRef: MatDialogRef<VibeFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Vibe | null
  ) {
    this.vibeForm = this.fb.group({
      date: [data ? new Date(data.date) : new Date(), Validators.required],
      rating: [data?.rating || 3, [Validators.required, Validators.min(1), Validators.max(5)]],
      note: [data?.note || '']
    });
  }

  onSubmit(): void {
    if (this.vibeForm.valid) {
      const formValue = this.vibeForm.value;
      const vibeData = {
        date: formValue.date.toISOString().split('T')[0],
        rating: Number(formValue.rating),
        note: formValue.note || undefined
      };

      if (this.data) {
        this.vibeService.updateVibe(this.data.id, vibeData).subscribe(() => {
          this.dialogRef.close(true);
        });
      } else {
        this.vibeService.createVibe(vibeData).subscribe(() => {
          this.dialogRef.close(true);
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}