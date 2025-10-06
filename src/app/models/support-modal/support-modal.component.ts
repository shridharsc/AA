import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-support-modal',
  templateUrl: './support-modal.component.html',
  styleUrls: ['./support-modal.component.scss']
})
export class SupportModalComponent implements OnInit{
  form!: FormGroup;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  constructor(private fb: FormBuilder,
    // private VdService: VdService,
    private snackbar: MatSnackBar,
    private dialogRef: MatDialogRef<SupportModalComponent>,private deviceService: DeviceDetectorService,private consentService: ConsentService) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.form = this.fb.group({
      emailBody: ['',Validators.required]
    })
  }

  get f() { return this.form.controls; }

  onSubmit() {
    console.log('valid:', this.form.valid);
    console.log('invalid:', this.form.invalid);
    if (this.form.invalid) {
      // const payload  = {
      //   email: 'aa@cateina.com',
      //   emailBody:  this.form.get('emailBody').value ? this.form.get('emailBody').value : ''
      // }
      console.log('email error:', this.form.get('emailBody')?.errors);
      // this.consentService.sendSupportEmail(payload).subscribe((res)=>{
      //   console.log("res",res)
      //   this.dialogRef.close('');
      // })
    } else {
      this.dialogRef.close('');
    }

  }
}
