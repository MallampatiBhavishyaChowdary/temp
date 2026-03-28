import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from '../../services/http.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  itemForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private auth: AuthService,
    private router: Router
  ) {
    this.itemForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit() {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    this.http.Login(this.itemForm.value).subscribe({
      next: (res) => {
        // Assuming backend returns: token + role + id
        this.auth.setLogin(res.token, res.role);
        localStorage.setItem("userId", res.id);

        alert("Login successful!");

        this.router.navigateByUrl('/dashboard');
      },
      error: () => {
        alert("Invalid username or password");
      }
    });
  }
}