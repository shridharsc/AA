import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit {

  subDomain: string = '';

  constructor(
    private fb: FormBuilder,
    private customKeyCloakService: CustomKeycloakService,
    private router: Router
  ) {
    console.log(window.location.hostname);
    if (window.location.hostname.split('.').length > 1) {
      this.subDomain = window.location.hostname.split('.')[0];
    } else {
      this.subDomain = 'comgo';
    }
  }

  userRegistrationForm;
  submitted: boolean = false;
  passwordHide:boolean = true;
  confirmPasswordHide:boolean = true;
  confirmPasswordError: boolean = false;

  ngOnInit(): void {
    this.userRegistrationForm = this.fb.group({
      firstName: ['', [ Validators.required ]],
      lastName: ['', [ Validators.required ]],
      email: ['', [ Validators.required, Validators.email ]],
      password: ['', [ Validators.required ]],
      confirmPassword: ['', [ Validators.required ]]
    });
  }

  get formControls() {
    return this.userRegistrationForm.controls;
  }

  submit() {
    this.submitted = true;
    if (this.userRegistrationForm.value.password !== this.userRegistrationForm.value.confirmPassword) {
      this.confirmPasswordError = true;
    } else {
      this.confirmPasswordError = false;
      if (this.userRegistrationForm.valid) {
        const userData = {
          email: this.userRegistrationForm.value.email,
          firstName: this.userRegistrationForm.value.firstName,
          lastName: this.userRegistrationForm.value.lastName,
          username: this.userRegistrationForm.value.email,
          realm: environment.realm,
          password: this.userRegistrationForm.value.password        };
        this.customKeyCloakService.registerKeycloakUser(userData).subscribe((res) => {
          console.log(res);

          this.router.navigate(['/auth/login']);
        })
      }
    }

  }

}
