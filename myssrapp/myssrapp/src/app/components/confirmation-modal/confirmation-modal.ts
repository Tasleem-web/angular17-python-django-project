import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  templateUrl: './confirmation-modal.html',
})
export class ConfirmationModalComponent {
  @Input() isOpen = false;
  @Input() isBusy = false;
  @Input() itemName = '';
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onBackdropClick(event: MouseEvent): void {
    if (!this.isBusy && event.target === event.currentTarget) {
      this.cancelled.emit();
    }
  }

  onEscape(): void {
    if (!this.isBusy) {
      this.cancelled.emit();
    }
  }
}
