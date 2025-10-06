import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-sms-modal',
  templateUrl: './sms-modal.component.html',
  styleUrls: ['./sms-modal.component.scss']
})
export class SmsModalComponent {

  send : boolean ;
  constructor(private dialogRef: MatDialogRef<SmsModalComponent>) {}

  sendSmsAgain() {
    this.send = true;
    console.log("Sending SMS Again .....",this.send);

    this.dialogRef.close({ send: this.send });
  }

  dontSendSmsAgain() {
    this.send = false;
    console.log("No SMS send .... ",this.send);
    this.dialogRef.close({ send: this.send });
  }
}
