import { ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { finalize } from 'rxjs';
import { ConfirmationModalComponent } from './components/confirmation-modal/confirmation-modal';
import { UserService } from './services/user.service';

interface Item {
  id?: number;
  name: string;
  description?: string;
  image_base64?: string;
}

export function alphaNumericValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === '' || value === null || value === undefined) {
    return null;
  }

  return typeof value === 'string' && /^[a-zA-Z0-9]+$/.test(value) ? null : { alphanumeric: true };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, ConfirmationModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private fb = inject(FormBuilder);
  private changeDetector = inject(ChangeDetectorRef);
  private userService = inject(UserService);
  @ViewChild('itemImageInput') private itemImageInput?: ElementRef<HTMLInputElement>;

  itemForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    description: ['', [Validators.required]],
  });

  items: Item[] = [];
  editingItemId: number | null = null;
  pendingDelete: Item | null = null;
  isDeleting = false;
  uploadedImageId: number | null = null;
  imagePreview: string | null = null;
  isUploading = false;

  ngOnInit() {
    this.getItems();
  }

  submitItem() {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    if (this.editingItemId === null) {
      this.addItem();
    } else {
      this.editItem();
    }
  }

  addItem() {
    if (this.itemForm.invalid || this.isUploading) return;

    const payload = {
      name: this.itemForm.get('name')?.value,
      description: this.itemForm.get('description')?.value,
      image_id: this.uploadedImageId,
    };

    this.userService.createUser(payload).subscribe({
      next: (createdItem: Item) => {
        this.items.unshift(createdItem);
        this.resetForm();
      },
      error: (error) => {
        console.error('Error creating item:', error);
      },
    });
  }

  onFileSelected(event: Event) {
    if (!(event.target instanceof HTMLInputElement)) return;

    const file = event.target.files?.[0] ?? null;
    this.uploadedImageId = null;
    this.imagePreview = null;
    if (!file) return;

    this.isUploading = true;
    this.userService
      .uploadImage(file)
      .pipe(finalize(() => (this.isUploading = false)))
      .subscribe({
        next: (response) => {
          this.uploadedImageId = response.id;
          this.imagePreview = response.image_base64;
        },
        error: (error) => {
          console.error('Error uploading image:', error);
        },
      });
  }

  clearImage() {
    this.uploadedImageId = null;
    this.imagePreview = null;
    if (this.itemImageInput) {
      this.itemImageInput.nativeElement.value = '';
    }
  }

  getItems() {
    this.userService.getUsers().subscribe({
      next: (users: Item[]) => {
        console.log('Users fetched:', users);
        this.items = users;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      },
    });
  }

  startEditing(index: number) {
    const item = this.items[index];
    if (item.id === undefined) {
      console.error('Cannot edit an item without an ID.');
      return;
    }

    this.editingItemId = item.id;
    this.itemForm.patchValue({
      name: item.name,
      description: item.description ?? '',
    });
  }

  editItem() {
    const id = this.editingItemId;
    if (id === null) {
      return;
    }

    this.userService.updateUser(id, this.itemForm.value).subscribe({
      next: (updatedItem: Item) => {
        const index = this.items.findIndex((item) => item.id === id);
        if (index !== -1) {
          this.items[index] = { ...updatedItem, id };
        }
        this.resetForm();
      },
      error: (error) => {
        console.error('Error updating item:', error);
      },
    });
  }

  private resetForm() {
    this.editingItemId = null;
    this.itemForm.reset({ name: '', description: '' });
    this.clearImage();
  }

  requestDelete(index: number) {
    this.pendingDelete = this.items[index] ?? null;
  }

  confirmDelete() {
    const item = this.pendingDelete;
    if (item === null || this.isDeleting) {
      return;
    }

    if (item.id === undefined) {
      console.error('Cannot delete an item without an ID.');
      return;
    }

    this.isDeleting = true;
    this.userService
      .deleteUser(item.id)
      .pipe(
        finalize(() => {
          this.isDeleting = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        complete: () => {
          const index = this.items.findIndex((currentItem) => currentItem.id === item.id);
          if (index !== -1) {
            this.removeItem(index);
          }
          this.pendingDelete = null;
        },
        error: (error) => {
          console.error('Error deleting item:', error);
        },
      });
  }

  cancelDelete() {
    if (this.isDeleting) {
      return;
    }
    this.pendingDelete = null;
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}
