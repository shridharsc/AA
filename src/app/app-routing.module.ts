import { LandingComponent } from './vd/landing/vd-landing.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { ConsentManagementComponent } from './layout/consent-management/consent-management.component';
import { Inject, Injectable, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { FiManagementComponent } from './fi-management/fi-management.component';
import { InitialComponent } from './core/shared/initial/initial.component';
import { LayoutComponent } from './layout/layout/layout.component';
import { FiManagementComponent } from './layout/fi-management/fi-management.component';
import { OrgSettingComponent } from './layout/org-setting/org-setting.component';
import { OrgProfileComponent } from './layout/org-profile/org-profile.component';
import { BrandingComponent } from './shared/branding/branding.component';
import { ProductComponent } from './shared/product/product.component';
import { AddProductModelComponent } from './models/add-product-model/add-product-model.component';
import { ConsentModalComponent } from './layout/consent-modal/consent-modal.component';
import { HomeComponent } from './layout/home/home.component';
import { LinkAccountsComponent } from './layout/link-accounts/link-accounts.component';
import { FipAccountAggregatorComponent } from './layout/FIP/fip-account-aggregator/fip-account-aggregator.component';
import { PreviewConsentManagementComponent } from './shared/preview-consent-management/preview-consent-management.component';
import { AggregatorModalComponent } from './layout/aggregator-modal/aggregator-modal.component';
import { AdminManagementComponent } from './shared/admin-management/admin-management.component';
import { RoleConfigarationComponent } from './shared/role-configaration/role-configaration.component';
import { AccountAggregatorComponent } from './shared/account-aggregator/account-aggregator.component';
import { UserViewModalComponent } from './layout/user-view-modal/user-view-modal.component';
import { RoleViewModalComponent } from './layout/role-view-modal/role-view-modal.component';
import { GroupsComponent } from './shared/groups/groups.component';
import { GroupViewModalComponent } from './layout/group-view-modal/group-view-modal.component';
import { SupportComponent } from './layout/support/support.component';
import { TicketViewDetailsComponent } from './shared/ticket-view-details/ticket-view-details.component';
import { LinkAccountsViewDetailsComponent } from './shared/link-accounts-view-details/link-accounts-view-details.component';
import { ConsentGenerationComponent } from './consent-generation/consent-generation/consent-generation.component';
import { AuthGuard } from './guard/auth.guard';
import { PasswordComponent } from './shared/password/password.component';
import { FiuDetailsComponent } from './layout/fiu-details/fiu-details.component';
import { FiViewDetailsComponent } from './layout/fi-view-details/fi-view-details.component';
import { SuccessComponent } from './shared/success/success.component';
import { AppearanceComponent } from './shared/appearance/appearance.component';
import { ProductDetailModalComponent } from './models/product-detail-modal/product-detail-modal.component';
import { AnalyticalReportComponent } from './layout/analytical-report/analytical-report/analytical-report.component';
import { AnalyticalReportModalComponent } from './layout/analytical-report-modal/analytical-report-modal/analytical-report-modal.component';
import { GrowxcdLandingComponent } from './Growxcd/growxcd-landing/growxcd-landing.component';
import { DOCUMENT } from '@angular/common';
import { ConsentCompletedComponent } from './shared/consent-completed/consent-completed.component';
const realmArray={
  'vdcap-uat-fiu' : LandingComponent,
  'growxcd-uat-fiu' : GrowxcdLandingComponent,
  'growxcd':GrowxcdLandingComponent,
  'vdcap' : LandingComponent,
  'localhost' : LandingComponent
}
@Injectable({
  providedIn: 'root'
})
export class DomainService {
  domain: string;

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.domain = this.document.location.hostname; // Get the domain name
  }
}

const routes: Routes = [
  {
    path: '',
    // pathMatch: 'full',
    // redirectTo: 'auth'
    component: getComponentBasedOnDomain()
  },
  {
    path: 'landing',
    component: GrowxcdLandingComponent
  },
  {
    path: 'auth',
    component: InitialComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./authentication/authentication.module').then(m => m.AuthenticationModule)
      }
    ]
  },
  {
    path: 'consent-generation',
    component: ConsentGenerationComponent,
    pathMatch: 'full',
    // canActivate: [AuthGuard]
  },
  {
    path: 'consent',
    component: ConsentGenerationComponent,
    pathMatch: 'full',
    // canActivate: [AuthGuard],
  },
  // {
  //   path: 'consent',
  //   component: ConsentManagementComponent,
  //   pathMatch: 'full',
  // },
  // {
  //   path: 'fi',
  //   component: FiManagementComponent,
  //   pathMatch: 'full',
  // },
  {
    path: 'success',
    component: SuccessComponent
  },
  {
    path: 'consent-process',
    component: ConsentCompletedComponent
  },
  {
    path: 'fiu',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'consents',
        component: ConsentManagementComponent,
        children: [ 
          {
              path: ':id',
              component: ConsentModalComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard],
          }
        ],
        // canActivate: [AuthGuard]
      },
      {
        path: 'previewConsent',
        component: PreviewConsentManagementComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard]
      },
      // {
      //   path: 'consent/:id',
      //   component: ConsentManagementComponent,
      //   pathMatch: 'full'
      // },
      {
        path: 'home',
        component: HomeComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard],
      },
      {
        path: 'requests',
        component: FiManagementComponent,
        // canActivate: [AuthGuard]
        children: [
          {
            path:':id',
            component:FiViewDetailsComponent,
            pathMatch: 'full',
          }
        ]
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard]
      },
      {
        path :'analytical_report',
        component : AnalyticalReportComponent,
        // pathMatch : 'full'
        children: [
          {
            path:':id',
            component:AnalyticalReportModalComponent,
            pathMatch: 'full',
          }
        ]
      },
      {
        path: 'org',
        component: OrgSettingComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard]
      },
      {
        path: 'profile',
        component: OrgProfileComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard]
      },
      {
        path: 'password',
        component: PasswordComponent,
        pathMatch: 'full',
        // canActivate: [AuthGuard]
      },
      {
        path : 'appearance',
        component: AppearanceComponent,
        pathMatch : 'full'
      },
      {
        path: 'branding',
        component:  BrandingComponent,
        // canActivate: [AuthGuard]
      },
      {
        path: 'products',
        component: ProductComponent,
        canActivate: [AuthGuard],
        children: [ 
          {
            path: ':id',
            component: ProductDetailModalComponent,
            pathMatch: 'full',
          },
        ],
      },
      {
        path: 'product/addProduct',
        component: AddProductModelComponent,
        children: [ 
          {
              path: ':id',
              component: AddProductModelComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard],
          }
        ],
        // canActivate: [AuthGuard],
      },
      {
        path: 'users',
        component: AdminManagementComponent,
        children: [ 
          {
              path: ':id',
              component: UserViewModalComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard]
          }
        ],
        // canActivate: [AuthGuard]
      },
      {
        path: 'roles',
        component: RoleConfigarationComponent,
        children: [ 
          {
              path: ':id',
              component: RoleViewModalComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard]
          }
        ],
        // canActivate: [AuthGuard]
      },
      {
        path: 'groups',
        component: GroupsComponent,
        children: [ 
          {
              path: ':id',
              component: GroupViewModalComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard]
          }
        ],
        // canActivate: [AuthGuard]
      },
      {
        path: 'aggregators',
        component: AccountAggregatorComponent,
        children: [ 
          {
              path: ':id',
              component: AggregatorModalComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard]
          }
        ],
        // canActivate: [AuthGuard],
      },
      {
        path: 'fiudetails',
        component: FiuDetailsComponent,
        
        // canActivate: [AuthGuard],
      },
      {
        path: 'supports',
        component: SupportComponent,
        children: [ 
          {
              path: ':id',
              component: TicketViewDetailsComponent,
              pathMatch: 'full',
              // canActivate: [AuthGuard]
          }
        ],
        // canActivate: [AuthGuard]
      },
      // {
      //   path:'grid',
      //   component: AgGridComponent,
      //   children: [ 
      //     {
      //         path: ':id',
      //         component: ConsentModalComponent,
      //         pathMatch: 'full'
      //     }
      //   ]
      // }
    ]
  },
  {
    path: 'fip',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'consents',
        component: ConsentManagementComponent,
        children: [ 
          {
              path: ':id',
              component: ConsentModalComponent,
              pathMatch: 'full',
              canActivate: [AuthGuard]
          }
        ],
        canActivate: [AuthGuard]
      },
      {
        path: 'home',
        component: HomeComponent,
        pathMatch: 'full',
        canActivate: [AuthGuard]
      },
      {
        path: 'requests',
        component: FiManagementComponent,
        pathMatch: 'full',
        canActivate: [AuthGuard]
      },
      {
        path: 'linked-account',
        component: LinkAccountsComponent,
        children: [
          {
            path: ':id',
            component: LinkAccountsViewDetailsComponent,
            pathMatch: 'full',
            canActivate: [AuthGuard]
          }
        ],
        canActivate: [AuthGuard]
      },
      {
        path: 'account-aggregator',
        component: FipAccountAggregatorComponent,
        pathMatch: 'full',
        canActivate: [AuthGuard]
      }
    ]
  }
];
function getComponentBasedOnDomain() {
  const domain = new DomainService(document).domain; 
  console.log("Full Domain: ", domain);
  const parts = domain.split('.'); 
  console.log("parts :",parts);
  const realmName = parts.length > 2 ? parts[0] : ''; // Get the subdomain
  console.log("Realm Name: ", realmName); 
  console.log("realmArray[realmName]",realmArray[realmName])
  return realmArray[realmName] || LandingComponent;
}
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
