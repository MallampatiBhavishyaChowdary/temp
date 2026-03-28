import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-payment-report',
  templateUrl: './payment-report.component.html',
  styleUrls: ['./payment-report.component.scss']
})
export class PaymentReportComponent implements OnInit {

  payments: any[] = [];

  constructor(
    private http: HttpService,
    private auth: AuthService,
    private router: Router,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    this.http.paymentReport().subscribe({
      next: (res) => {
        this.payments = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}