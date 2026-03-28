import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-cars',
  templateUrl: './cars.component.html',
  styleUrls: ['./cars.component.scss']
})
export class CarsComponent implements OnInit {

  itemForm: FormGroup;
  availableCars: any[] = [];
  userId: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService,
    private http: HttpService,
    private datePipe: DatePipe
  ) {
    this.itemForm = this.fb.group({
      rentalStartDate: ['', Validators.required],
      rentalEndDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.userId = this.auth.getRole(); // just for consistency (not used)
    this.loadCars();
  }

  loadCars() {
    this.http.getCarsAvailable().subscribe({
      next: (res) => {
        this.availableCars = res;
      },
      error: (err) => console.error(err)
    });
  }

  bookCar(carId: any) {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    const userId = localStorage.getItem("userId") || 1; // fallback
    const payload = this.itemForm.value;

    this.http.bookACar(payload, userId, carId).subscribe({
      next: () => {
        alert('Car booked successfully!');
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to book car');
      }
    });
  }
}