import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-ticket-comments',
  templateUrl: './ticket-comments.component.html',
  styleUrls: ['./ticket-comments.component.scss']
})
export class TicketCommentsComponent implements OnInit {
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  constentStyleData;
  panelOpenState: boolean = false;
  commentsForm:FormGroup;
  getAllComments = [];
  ticketId:string;
  backgroundImage;
  constructor(
    private consentService: ConsentService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService,
    private fb:FormBuilder
  ) {

  }
  ngOnInit(): void {
    this.commentsForm = this.fb.group({
      description:[''],
      file:''
    })
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.ticketId = params['id']
      });
    this.getAllComment()
  }

  addFile(event) {
    if (event.target.files[0].type.startsWith("image")) {
      if (event.target.files && event.target.files[0]) {
        const reader = new FileReader();

        reader.readAsDataURL(event.target.files[0]); // read file as data url
        // this.selectedFile  = event.target.files[0]
        // reader.onload = (event: any) => {
          // called once readAsDataURL is completed
          // this.bckgrndImgUrl = event.target.result;
        // };
      }
      this.backgroundImage = event.target.files[0];
    }
  }

  appTheme() {
    this.consentService.appTheme.subscribe((res) => {
      this.constentStyleData = res
    })
  }

  onSubmit() {
    console.log("comments",this.commentsForm)
    if(this.commentsForm.get('description').value) {
      const payload = {
        "body": {
          "content": [
            {
              "content": [
                {
                  "text": this.commentsForm.get('description').value ? this.commentsForm.get('description').value : '',
                  "type": "text"
                }
              ],
              "type": "paragraph"
            }
          ],
          "type": "doc",
          "version": 1
        }
      }
  
      this.consentService.addComments(payload,this.ticketId).subscribe((res) => {
        console.log("res",res)
        this.getAllComment();
        // if (res) {
          this.snackbar.open(`add comments successfully`, 'Dismiss', {
            duration: 5000
          });
        // }
        this.commentsForm.reset();
      }, (error) => {
        this.getAllComment();
        this.commentsForm.reset();
        console.log("error",error)
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
    }
    if(this.commentsForm.get('file').value) {
      const formData = new FormData();
      if(this.backgroundImage) {
        formData.append('files', this.backgroundImage);
      }
      this.consentService.addSupportAttachment(formData,this.ticketId).subscribe((res) => {
        console.log("res",res)
        this.backgroundImage = '';
        // if (res) {
          this.snackbar.open(`Attachment added successfully`, 'Dismiss', {
            duration: 5000
          });
        // }
        this.commentsForm.reset();
      }, (error) => {
        this.commentsForm.reset();
        this.backgroundImage = '';
        console.log("error",error)
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
    }

  }

  getAllComment() {
    this.consentService.getCommentsById(this.ticketId).subscribe((res)=>{
      console.log("res",res)
      this.getAllComments = res?.comments
    }, (error) => {
      console.log("error",error)
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }
}
