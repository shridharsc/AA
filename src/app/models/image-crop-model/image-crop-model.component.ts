import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ImageCroppedEvent } from 'ngx-image-cropper';

@Component({
  selector: 'app-image-crop-model',
  templateUrl: './image-crop-model.component.html',
  styleUrls: ['./image-crop-model.component.scss']
})
export class ImageCropModelComponent implements OnInit {

  ImgChangeEvt = '';
  cropImgPreview;
  imageURL = '';

  constructor(
    public dialogRef: MatDialogRef<ImageCropModelComponent>,
    @Inject(MAT_DIALOG_DATA) public imageData,
  ) { }

  ngOnInit(): void {
    this.ImgChangeEvt = this.imageData.imageEvent;
  }


  // onFileChange(event: any): void {
  //     this.bckgrndImgChangeEvt = event;
  // }
  cropImg(e: ImageCroppedEvent) {
    const imageBlob = this.dataURItoBlob(e.base64);
    const imageName = this.imageData.type+'.png';
    const imageFile = new File([imageBlob], imageName, { type: 'image/png' });
    this.cropImgPreview = imageFile;
    this.imageURL = e.base64;
    // const imageFile = new File([imageBlob], imageName, { type: 'image/png' });
    // console.log("Img preview:", );
  }
  imgLoad() {
    // display cropper tool
  }
  initCropper() {
    // init cropper
  }

  imgFailed() {
    // error msg
  }

  closeDialog() {
    this.dialogRef.close({ imageFile: this.cropImgPreview, imageurl: this.imageURL });
  }

  dataURItoBlob(dataURI) {
    const byteString = atob(dataURI.replace(/^data:image\/(png|jpeg|jpg);base64,/, ''));
    // const byteString = window.atob(dataURI);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([int8Array], { type: 'image/png' });
    return blob;
  }


}
