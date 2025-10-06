import { Injectable, EventEmitter } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataSharingService {
  clicked: EventEmitter<void> = new EventEmitter<void>();
  clickedToUpdateGroupList: EventEmitter<void> = new EventEmitter<void>();
  loggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loggedInName : BehaviorSubject<string> = new BehaviorSubject<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private roles : BehaviorSubject<any> = new BehaviorSubject<any>('');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private pathDataShared = new BehaviorSubject<any>({});
  
  sharedData$ = this.pathDataShared.asObservable();

  FITypeData = new BehaviorSubject(null);
  constructor() {  }

  emitClickEvent() {
    this.clicked.emit();
  }

  emitClickEventForGroupName() {
    this.clickedToUpdateGroupList.emit();
  }

  showHeader(boolean,username){ 
    console.log("username-----",username);
       
    this.loggedInSubject.next(boolean)    
    this.loggedInName.next(username)
  }

  setData(data) { 
    this.FITypeData.next(data);
  }
  updatePathSharedData(data) {
    this.pathDataShared.next(data);
  }
 
  setRoleValue(value) {
    this.roles.next(value);
  }

  getRoleValue() {
    return this.roles.getValue();
  }

}
