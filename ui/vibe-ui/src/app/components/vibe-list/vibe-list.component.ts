// path: vibe-demo/ui/vibe-ui/src/app/components/vibe-list/vibe-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { VibeService } from '../../services/vibe.service';
import { Vibe } from '../../models/vibe';
import { VibeFormComponent } from '../vibe-form/vibe-form.component';

@Component({
  selector: 'app-vibe-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Vibe Board</mat-card-title>
        <mat-card-subtitle>Track your daily vibes</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="actions">
          <button mat-raised-button color="primary" (click)="openVibeForm()">
            <mat-icon>add</mat-icon>
            Add Vibe
          </button>
        </div>
        
        <table mat-table [dataSource]="vibes" class="mat-elevation-z8">
          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef>Date</th>
            <td mat-cell *matCellDef="let vibe">{{ formatDate(vibe.date) }}</td>
          </ng-container>

          <ng-container matColumnDef="rating">
            <th mat-header-cell *matHeaderCellDef>Rating</th>
            <td mat-cell *matCellDef="let vibe">
              <span class="rating">{{ '★'.repeat(vibe.rating) }}{{ '☆'.repeat(5 - vibe.rating) }}</span>
            </td>
          </ng-container>

          <ng-container matColumnDef="note">
            <th mat-header-cell *matHeaderCellDef>Note</th>
            <td mat-cell *matCellDef="let vibe">{{ vibe.note || '-' }}</td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let vibe">
              <button mat-icon-button color="primary" (click)="editVibe(vibe)">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deleteVibe(vibe.id)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./vibe-list.component.scss']
})
export class VibeListComponent implements OnInit {
  vibes: Vibe[] = [];
  displayedColumns: string[] = ['date', 'rating', 'note', 'actions'];

  constructor(
    private vibeService: VibeService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadVibes();
  }

  loadVibes(): void {
    this.vibeService.getVibes().subscribe(vibes => {
      this.vibes = vibes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  }

  openVibeForm(vibe?: Vibe): void {
    const dialogRef = this.dialog.open(VibeFormComponent, {
      width: '400px',
      data: vibe
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadVibes();
      }
    });
  }

  editVibe(vibe: Vibe): void {
    this.openVibeForm(vibe);
  }

  deleteVibe(id: number): void {
    if (confirm('Are you sure you want to delete this vibe?')) {
      this.vibeService.deleteVibe(id).subscribe(() => {
        this.loadVibes();
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}