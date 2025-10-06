import { CUSTOM_ELEMENTS_SCHEMA , NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NotificationCenterModule } from '@novu/notification-center-angular';

import { MatDividerModule } from "@angular/material/divider";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import { MatDialogModule } from "@angular/material/dialog";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatInputModule } from '@angular/material/input';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatTableModule } from "@angular/material/table";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatListModule } from "@angular/material/list";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatMenuModule } from "@angular/material/menu";
import { MatCheckboxModule } from '@angular/material/checkbox';

import { FlexLayoutModule } from '@angular/flex-layout';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { InitialComponent } from './core/shared/initial/initial.component';
import { ConsentManagementComponent } from './layout/consent-management/consent-management.component';
import { FiManagementComponent } from './layout/fi-management/fi-management.component';
import { ConsentModalComponent } from './layout/consent-modal/consent-modal.component';
import { LayoutComponent } from './layout/layout/layout.component';
import { SearchPipe } from './core/shared/search.pipe';
import { TypeFilterPipe } from './core/shared/type-filter.pipe';
import { FiStatusFilterPipe } from './core/shared/fi-status-filter.pipe';
import { ConsentStatusFilterPipe } from './core/shared/consent-status-filter.pipe';
import { ConsentsComponent } from './shared/consents/consents.component';
import { MatTabsModule } from '@angular/material/tabs';
import { CommonModule, DatePipe, AsyncPipe } from '@angular/common';
import { OrgSettingComponent } from './layout/org-setting/org-setting.component';
import { OrgProfileComponent } from './layout/org-profile/org-profile.component';
import { AdminManagementComponent } from './shared/admin-management/admin-management.component';
import { RoleConfigarationComponent } from './shared/role-configaration/role-configaration.component';
import { GroupsComponent } from './shared/groups/groups.component';
import { PaymentComponent } from './shared/payment/payment.component';
import { PackagesComponent } from './shared/packages/packages.component';
import { PasswordComponent } from './shared/password/password.component';
import { AddUserModelComponent } from './models/add-user-model/add-user-model.component';
import { AddRoleModelComponent } from './models/add-role-model/add-role-model.component';
import { CreateGroupModelComponent } from './models/create-group-model/create-group-model.component';
import { MatChipsModule } from '@angular/material/chips';
import { ProductComponent } from './shared/product/product.component';
import { AddProductModelComponent } from './models/add-product-model/add-product-model.component';
import { PreviewModelComponent } from './models/preview-model/preview-model.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { BrandingComponent } from './shared/branding/branding.component';
import { ImageCropModelComponent } from './models/image-crop-model/image-crop-model.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { MatTooltipModule} from '@angular/material/tooltip';
import { AgGridModule } from 'ag-grid-angular';
import { AgGridComponent } from './layout/ag-grid/ag-grid.component';
import { ConsentActionButtonComponent } from './shared/consent-action-button/consent-action-button.component';
import { FiActionButtonComponent } from './shared/fi-action-button/fi-action-button.component';
import { SelectRoleModalComponent } from './models/select-role-modal/select-role-modal.component';
import { ConfirmModalComponent } from './models/confirm-modal/confirm-modal.component';
// import 'ag-grid-enterprise'
import { TitleCasePipe } from '@angular/common';
import { HomeComponent } from './layout/home/home.component';
import { AccountAggregatorComponent } from './shared/account-aggregator/account-aggregator.component';
import { AggregatorActionButtonComponent } from './shared/aggregator-action-button/aggregator-action-button.component';
import { RaiseConsentModalComponent } from './models/raise-consent-modal/raise-consent-modal.component';
import { LinkAccountsComponent } from './layout/link-accounts/link-accounts.component';
import { FipAccountAggregatorComponent } from './layout/FIP/fip-account-aggregator/fip-account-aggregator.component';
import { UserActionButtonComponent } from './shared/user-action-button/user-action-button.component';
import { RoleActionButtonComponent } from './shared/role-action-button/role-action-button.component';
import { ProductActionButtonComponent } from './shared/product-action-button/product-action-button.component';
import { ProductFytypeComponent } from './shared/product-fytype/product-fytype.component';
import { AgChartsAngularModule } from 'ag-charts-angular';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { CustomerIdComponent } from './shared/customer-id/customer-id.component';
import { UserHeaderNameComponent } from './shared/user-header-name/user-header-name.component';
import { SpaceReplacePipe } from './core/shared/space-replace.pipe';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { PreviewConsentManagementComponent } from './shared/preview-consent-management/preview-consent-management.component';
import { AgGridCommunityComponent } from './shared/ag-grid-community/ag-grid-community.component';
import { AgGridEnterpriseComponent } from './shared/ag-grid-enterprise/ag-grid-enterprise.component';
import { AggregatorModalComponent } from './layout/aggregator-modal/aggregator-modal.component';
import { SuccessModalComponent } from './models/success-modal/success-modal.component';
import { LowerCasePipe } from './core/shared/lower-case.pipe';
import { UserViewModalComponent } from './layout/user-view-modal/user-view-modal.component';
import { RoleViewModalComponent } from './layout/role-view-modal/role-view-modal.component';
import { AddGroupModalComponent } from './models/add-group-modal/add-group-modal.component';
import { GroupViewModalComponent } from './layout/group-view-modal/group-view-modal.component';
import { AddUsersComponent } from './group/add-users/add-users.component';
import { ChildGroupComponent } from './group/child-group/child-group.component';
import { AssignRolesComponent } from './group/assign-roles/assign-roles.component';
import { SupportComponent } from './layout/support/support.component';
import { RaiseTicketComponent } from './models/raise-ticket/raise-ticket.component';
import { TicketViewDetailsComponent } from './shared/ticket-view-details/ticket-view-details.component';
import { TicketCommentsComponent } from './shared/ticket-comments/ticket-comments.component';
import { TicketFilesComponent } from './shared/ticket-files/ticket-files.component';
import {MatExpansionModule} from '@angular/material/expansion';
import { LinkAccountsViewDetailsComponent } from './shared/link-accounts-view-details/link-accounts-view-details.component';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { InterceptorInterceptor } from './Intercepteor/interceptor.interceptor';
import { LandingComponent } from './vd/landing/vd-landing.component';
import { VdModalComponent } from './vd/vd-modal/vd-modal.component';
import { ConsentCreateComponent } from './consent-generation/consent-create/consent-create.component';
import { ConsentFormComponent } from './consent-generation/consent-form/consent-form.component';
import { ConsentFormGenerationComponent } from './consent-generation/consent-form-generation/consent-form-generation.component';
import { ConsentGenerationComponent } from './consent-generation/consent-generation/consent-generation.component';
import { ConsentPreviewComponent } from './consent-generation/consent-preview/consent-preview.component';
import { NgxCarouselModule } from  'ngx-light-carousel';
import { SendEmailComponent } from './consent-generation/send-email/send-email.component'
import {MAT_RADIO_DEFAULT_OPTIONS, MatRadioModule} from '@angular/material/radio';
import { FiuDetailsComponent } from './layout/fiu-details/fiu-details.component';
import { FiViewDetailsComponent } from './layout/fi-view-details/fi-view-details.component';
import {ClipboardModule} from '@angular/cdk/clipboard';
import { SuccessComponent } from './shared/success/success.component';
import { SupportModalComponent } from './models/support-modal/support-modal.component';
import { AppearanceComponent } from './shared/appearance/appearance.component';
import { ProductDetailModalComponent } from './models/product-detail-modal/product-detail-modal.component';
import { NgxMatDatetimePickerModule, NgxMatTimepickerModule,NgxMatNativeDateModule } from '@angular-material-components/datetime-picker';

export const DATETIME_FORMATS = {
  parse: {
    dateInput: 'l, L, LTS',
  },
  display: {
    dateInput: 'DD/MM/YY HH:mm',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM-YYYY',
  },
};
import {MatBadgeModule} from '@angular/material/badge';
import { JwtHelperService, JWT_OPTIONS } from '@auth0/angular-jwt';
import { SmsModalComponent } from './models/sms-modal/sms-modal.component';
import { AnalyticalReportComponent } from './layout/analytical-report/analytical-report/analytical-report.component';
import { AnalyticalReportModalComponent } from './layout/analytical-report-modal/analytical-report-modal/analytical-report-modal.component';
import { GrowxcdLandingComponent } from './Growxcd/growxcd-landing/growxcd-landing.component';
import { ConsentCompletedComponent } from './shared/consent-completed/consent-completed.component';


@NgModule({
  declarations: [
    AppComponent,
    InitialComponent,
    ConsentManagementComponent,
    FiManagementComponent,
    ConsentModalComponent,
    LayoutComponent,
    SearchPipe,
    TypeFilterPipe,
    FiStatusFilterPipe,
    ConsentStatusFilterPipe,
    ConsentsComponent,
    OrgSettingComponent,
    OrgProfileComponent,
    AdminManagementComponent,
    RoleConfigarationComponent,
    GroupsComponent,
    PaymentComponent,
    PackagesComponent,
    PasswordComponent,
    AddUserModelComponent,
    AddRoleModelComponent,
    CreateGroupModelComponent,
    ProductComponent,
    AddProductModelComponent,
    PreviewModelComponent,
    BrandingComponent,
    ImageCropModelComponent,
    AgGridComponent,
    ConsentActionButtonComponent,
    FiActionButtonComponent,
    SelectRoleModalComponent,
    ConfirmModalComponent,
    HomeComponent,
    DashboardComponent,
    AccountAggregatorComponent,
    AggregatorActionButtonComponent,
    RaiseConsentModalComponent,
    LinkAccountsComponent,
    FipAccountAggregatorComponent,
    UserActionButtonComponent,
    RoleActionButtonComponent,
    ProductActionButtonComponent,
    ProductFytypeComponent,
    CustomerIdComponent,
    UserHeaderNameComponent,
    SpaceReplacePipe,
    PreviewConsentManagementComponent,
    AgGridCommunityComponent,
    AgGridEnterpriseComponent,
    AggregatorModalComponent,
    SuccessModalComponent,
    LowerCasePipe,
    UserViewModalComponent,
    RoleViewModalComponent,
    AddGroupModalComponent,
    GroupViewModalComponent,
    AddUsersComponent,
    ChildGroupComponent,
    AssignRolesComponent,
    SupportComponent,
    RaiseTicketComponent,
    TicketViewDetailsComponent,
    TicketCommentsComponent,
    TicketFilesComponent,
    LinkAccountsViewDetailsComponent,
    LandingComponent,
    VdModalComponent,
    ConsentCreateComponent,
    ConsentFormComponent,
    ConsentFormGenerationComponent,
    ConsentGenerationComponent,
    ConsentPreviewComponent,
    SendEmailComponent,
    FiuDetailsComponent,
    FiViewDetailsComponent,
    SuccessComponent,
    SupportModalComponent,
    AppearanceComponent,
    ProductDetailModalComponent,
    SmsModalComponent,
    AnalyticalReportComponent,
    AnalyticalReportModalComponent,
    GrowxcdLandingComponent,
    ConsentCompletedComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    NotificationCenterModule,
    MatDividerModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDialogModule,
    MatProgressBarModule,
    MatCardModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatAutocompleteModule,
    MatSnackBarModule,
    MatPaginatorModule,
    MatTableModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    MatMenuModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    FlexLayoutModule,
    MatTabsModule,
    CommonModule,
    MatChipsModule,
    MatSlideToggleModule,
    ImageCropperModule,
    MatTooltipModule,
    AgGridModule,
    TitleCasePipe,
    AsyncPipe,
    AgChartsAngularModule,
    NgxSkeletonLoaderModule,
    MatExpansionModule,
    NgxMatSelectSearchModule,
    NgxCarouselModule,
    MatRadioModule,
    ClipboardModule,
    NgxMatDatetimePickerModule,
    NgxMatTimepickerModule,
    NgxMatNativeDateModule,
    MatBadgeModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    SearchPipe,
    DatePipe,
    TitleCasePipe,
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
    { 
      provide: HTTP_INTERCEPTORS, useClass: InterceptorInterceptor, multi:true
    },
    {
      provide: MAT_RADIO_DEFAULT_OPTIONS,
      useValue: { color: 'accent' },
    },
    // { provide: NGX_MAT_DATE_FORMATS, useValue: DATETIME_FORMATS }
    { provide: JWT_OPTIONS, useValue: JWT_OPTIONS }, JwtHelperService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
