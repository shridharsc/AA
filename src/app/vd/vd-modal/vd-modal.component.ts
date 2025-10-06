import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
// import { VdService } from 'src/app/services/vd.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-vd-modal',
  templateUrl: './vd-modal.component.html',
  styleUrls: ['./vd-modal.component.scss']
})
export class VdModalComponent implements OnInit {
  form!: FormGroup;
  constructor(private fb: FormBuilder,
    // private VdService: VdService,
    private snackbar: MatSnackBar,
    private dialogRef: MatDialogRef<VdModalComponent>) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],
      name: ['', Validators.required],
      description: ['', Validators.required]
    })
  }

  get f() { return this.form.controls; }

  onSubmit() {
    console.log('valid:', this.form.valid);
    console.log('invalid:', this.form.invalid);
    if (this.form.invalid) {
      console.log('email error:', this.form.get('email')?.errors);
      if (this.form.get('email')?.errors) {
        this.snackbar.open(`Email is required and must be a valid email address.`, 'Dismiss', {
          duration: 5000
        });
        return;
      }
      if (this.form.get('name')?.errors) {
        this.snackbar.open(`Aggregator name is required.`, 'Dismiss', {
          duration: 5000
        });
        return;
      }
      if (this.form.get('description')?.errors) {
        this.snackbar.open(`Please describe the issue.`, 'Dismiss', {
          duration: 5000
        });
        return;
      }
    } else {
      console.log("this.form", this.form.valid)
      const email = this.form.get('email');
      const name = this.form.get('name');
      const description = this.form.get('description');
      let payload = {}
      if (email !== null && name !== null && description !== null) {
        payload = {
          email: email.value ? email.value : '',
          name: name.value ? name.value : '',
          description: description.value ? description.value : ''
        }
      }
      console.log("payload", payload)
      this.snackbar.open(`Your grievance has been submitted successfully.`, 'Dismiss', {
        duration: 5000
      });
      this.dialogRef.close('');
      // this.VdService.postGrievance(payload).subscribe((res)=>{
      //   this.form.reset();
      //   this.snackbar.open(`success`, 'Dismiss', {
      //     duration: 5000
      //   });
      // },(err)=>{
      //    console.log("error",err)
      //    this.snackbar.open(err, 'Dismiss', {
      //     duration: 5000
      //   });
      // })
    }

  }
}
