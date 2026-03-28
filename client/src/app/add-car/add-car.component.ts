import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-add-car',
  templateUrl: './add-car.component.html',
  styleUrls: ['./add-car.component.scss']
})
export class AddCarComponent implements OnInit {

  carForm!: FormGroup;
  categories: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService,
    private http: HttpService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCategories();
  }

  initForm() {
    this.carForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      manufactureYear: ['', Validators.required],
      registrationNumber: ['', Validators.required],
      status: ['available', Validators.required],
      rentalRatePerDay: ['', Validators.required],
      categoryId: ['', Validators.required]
    });
  }

  loadCategories() {
    this.http.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res;
      }
    });
  }

  submit() {
    if (this.carForm.invalid) {
      this.carForm.markAllAsTouched();
      return;
    }

    const payload = this.carForm.value;

    this.http.createCar(payload).subscribe({
      next: () => {
        alert('Car Added Successfully');
        this.router.navigateByUrl('/cars');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to add car');
      }
    });
  }
}