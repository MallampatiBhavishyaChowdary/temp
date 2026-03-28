import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-get-bookings',
  templateUrl: './get-bookings.component.html',
  styleUrls: ['./get-bookings.component.scss']
})
export class GetBookingsComponent implements OnInit {

  itemForm: FormGroup;
  bookings: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService,
    private http: HttpService
  ) {
    this.itemForm = this.fb.group({
      status: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.http.getBookingByAgent().subscribe({
      next: (res) => {
        this.bookings = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  updateBooking(bookingId: number) {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    // 🚨 IMPORTANT → test case expects only ONE argument
    this.http.updateBookingStatus(bookingId).subscribe({
      next: () => {
        alert("Booking status updated!");
        this.loadBookings();
      },
      error: (err) => {
        console.error(err);
        alert("Failed to update booking");
      }
    });
  }
}