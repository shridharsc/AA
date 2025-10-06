import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceDetectorService } from 'ngx-device-detector';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { UserService } from 'src/app/core/services/user.service';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss']
})
export class ConfirmModalComponent implements OnInit {
  userDetails;
  message: string;
  type;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  groupId: string;
  constructor(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data,
    private userService: UserService,
    private consentService : ConsentService,
    private deviceService: DeviceDetectorService,
    private customKeycloakService: CustomKeycloakService
    ) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.userDetails = this.data.userDetails;
    this.type = this.data.type;
    this.message = this.data.message;
    this.groupId = this.data.groupId
  }

  delete(){
    console.log("this.type",this.type)
    console.log("userDetails:",this.userDetails);
    if(this.type === 'role') {
      for(let i=0;i<this.userDetails.length;i++) {
        console.log("this.userDetails[i].id",this.userDetails[i])
        if(this.userDetails[i].role_id){
          const payload = {
            id: this.userDetails[i].role_id,
            name: this.userDetails[i].role_name
          } 
          console.log("payload--->",payload)
          this.userService.deleteRole(payload).subscribe(() => {
            this.snackbar.open(`Deleted ${this.userDetails[i].name}`, 'Dismiss', {
              duration: 5000
            });
          }, (error) => {
            console.log("Error:", error);
          })
        }
      }
      this.dialogRef.close('closed');
    }
    if(this.type === 'user') {
      if(this.userDetails.length > 0) {
        for(let i=0;i<this.userDetails.length;i++) {
          console.log("this.userDetails[i].id",this.userDetails[i].id)
          if(this.userDetails[i].id){
            this.userService.deleteUser(this.userDetails[i].id).subscribe(() => {
              this.snackbar.open(`Deleted ${this.userDetails[i].email}`, 'Dismiss', {
                duration: 5000
              });
            }, (error) => {
              console.log("Error:", error);
            })
          }
        }
        this.dialogRef.close('closed');
    }else {
      if(this.userDetails.product_id){
        // console.log("delete product")
        this.consentService.deleteProduct(this.userDetails.product_id).subscribe(() => {
          this.snackbar.open(`Deleted ${this.userDetails.productName} product`, 'Dismiss', {
            duration: 5000
          });
          this.dialogRef.close('delete');
        }, (error) => {
          console.log("Error:", error);
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
      else{
        this.userService.deleteUser(this.userDetails.id).subscribe(() => {
          this.snackbar.open(`Deleted ${this.userDetails.email}`, 'Dismiss', {
            duration: 5000
          });
          this.dialogRef.close('closed');
        }, (error) => {
          console.log("Error:", error);
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
    }
    }
    if(this.type === 'groupUser') {
      console.log("userDetails",this.userDetails)
      if(this.userDetails.length > 0) {
        for(let i=0;i<this.userDetails.length;i++) {
          const payload = {
            groupId: this.groupId,
            userId: this.userDetails[i].id
          }
          this.userService.removeUserFromGroup(payload).subscribe(() => {
            this.snackbar.open(`Removed user from the group`, 'Dismiss', {
              duration: 5000
            });
          }, (error) => {
            console.log("Error:", error);
          })
        }
      this.dialogRef.close('closed');
      }
    }
    if(this.type === 'group'){
      for(let i=0;i<this.userDetails.length;i++) {
        if(this.userDetails[i].id){
          this.userService.deleteGroup(this.userDetails[i].id).subscribe(() => {
            this.snackbar.open(`Deleted ${this.userDetails[i].name}`, 'Dismiss', {
              duration: 5000
            });
          }, (error) => {
            console.log("Error:", error);
          })
        }
      }
      this.dialogRef.close('closed');
    }
    if(this.type === 'ticket') {
      if(this.userDetails.length > 0) {
        for(let i=0;i<this.userDetails.length;i++) {
          console.log("this.userDetails[i].key",this.userDetails[i].key)
          if(this.userDetails[i].key){
            this.consentService.deleteIssueById(this.userDetails[i].key).subscribe(() => {
              this.snackbar.open(`Deleted ${this.userDetails[i].key}`, 'Dismiss', {
                duration: 5000
              });
            }, (error) => {
              console.log("Error:", error);
            })
          }
        }
        this.dialogRef.close('closed');
    }else{
        for(let i=0;i<this.userDetails.length;i++) {
          if(this.userDetails[i].key){
            this.consentService.deleteIssueById(this.userDetails[i].key).subscribe(() => {
              this.snackbar.open(`Deleted ${this.userDetails[i].key}`, 'Dismiss', {
                duration: 5000
              });
            }, (error) => {
              console.log("Error:", error);
            })
          }
        }
      this.dialogRef.close('closed');
      }
    }
    if(this.type === 'groupRole'){
      console.log("payload",this.userDetails);
      if(this.userDetails){
        this.userService.deleteRoleOfGroup(this.userDetails.roles,this.userDetails.groupId).subscribe(() => {
          this.snackbar.open(`Scope mapping successfully removed`, 'Dismiss', {
            duration: 5000
          });
        }, (error) => {
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
          console.log("Error:", error);
        })
      }
      this.dialogRef.close('closed');
    }
    if(this.type === 'attachment') {
      this.consentService.deleteAttachmentById(this.userDetails.id).subscribe(() => {
        this.snackbar.open(`Deleted ${this.userDetails.filename}`, 'Dismiss', {
          duration: 5000
        });
        this.dialogRef.close('delete');
      }, (error) => {
        console.log("Error:", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
      this.dialogRef.close('closed');
    }
    if(this.type === 'deleteGroupFromUser') {
      this.consentService.deleteGroupFromUser(this.data.userId,this.data.groupId).subscribe(() => {
        this.snackbar.open(`Deleted group`, 'Dismiss', {
          duration: 5000
        });
        this.dialogRef.close('delete');
      }, (error) => {
        console.log("Error:", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
      this.dialogRef.close('closed');
    }
    if(this.type === 'changePassword') {
      this.customKeycloakService.changePassword();
      this.dialogRef.close('closed');
    }
    if(this.type === 'appearance') {
      console.log("this.data",this.userDetails)
      this.consentService.deleteAppearance(this.userDetails[0].config_id).subscribe(() => {
        this.snackbar.open(`Deleted appearance`, 'Dismiss', {
          duration: 5000
        });
        this.dialogRef.close('delete');
      }, (error) => {
        console.log("Error:", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
      this.dialogRef.close('closed');
    }
  }

}
