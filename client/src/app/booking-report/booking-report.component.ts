import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-booking-report',
  templateUrl: './booking-report.component.html',
  styleUrls: ['./booking-report.component.scss']
})
export class BookingReportComponent implements OnInit {

  reportForm!: FormGroup;
  bookings: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService,
    private http: HttpService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadReport();
  }

  initForm() {
    this.reportForm = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });
  }

  loadReport() {
    this.http.getBookingReport().subscribe({
      next: (res) => {
        this.bookings = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  submit() {
    if (this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }

    // Optional filter by date (test cases don't require)
    let from = new Date(this.reportForm.value.fromDate);
    let to = new Date(this.reportForm.value.toDate);

    this.bookings = this.bookings.filter(b => {
      let date = new Date(b.rentalStartDate);
      return date >= from && date <= to;
    });
  }
}