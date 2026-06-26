import { BrowserModule } from '@angular/platform-browser';
import { NgModule, Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HttpModule } from '@angular/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatSelectModule } from '@angular/material/select';
import { MatGridListModule } from '@angular/material/grid-list';
import { JwtModule } from '@auth0/angular-jwt';
import { AuthService } from './services/auth.service';
import { AuthGuard } from './auth.guard';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { ChartsModule } from 'ng2-charts';
import { PushNotificationsModule } from 'ng-push';


import {
  MatChipsModule,
  MatToolbarModule,
  MatSidenavModule,
  MatInputModule,
  MatNativeDateModule,
  MatButtonModule,
  MatCheckboxModule,
  MatDatepickerModule,
  MatFormFieldModule,
  MatListModule,
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
  MatMenuModule,
  MatTabsModule

} from '@angular/material';
//import 'ag-grid-enterprise';
import { AppComponent } from './app.component';
import { AgGridModule } from 'ag-grid-angular';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { SearchReportComponent } from './component/search-report/search-report.component';
import { LoginComponent } from './component/login/login.component';
import { UserDashboardComponent } from './component/user-dashboard/user-dashboard.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ConfComponent } from './component/conf/conf.component';
import { ManageUserComponent } from './component/manage-user/manage-user.component';
import { UserActionComponent } from './component/user-action/user-action.component';
import { ManageUpdateDeleteComponent } from './component/manage-update-delete/manage-update-delete.component';
import { AnalyticsComponent } from './component/analytics/analytics.component';
import { SignUpComponent } from './component/sign-up/sign-up.component';
import { ProfileComponent } from './component/profile/profile.component';
import { EditProfileComponent } from './component/edit-profile/edit-profile.component';
import { AddVehicleComponent } from './component/add-vehicle/add-vehicle.component';
import { SubscriptionComponent } from './component/subscription/subscription.component';
import { MyPlanComponent } from './component/my-plan/my-plan.component';
import { CustomerFeedbackComponent } from './component/customer-feedback/customer-feedback.component';
import { ViewCleanerComponent } from './component/view-cleaner/view-cleaner.component';
import { AboutCarcuroComponent } from './component/about-carcuro/about-carcuro.component';
import { CustomerReferralComponent } from './component/customer-referral/customer-referral.component';
import { ViewWashHistoryComponent } from './component/view-wash-history/view-wash-history.component';
import { ResetOtpComponent } from './component/reset-otp/reset-otp.component';
import { ConfirmPasswordComponent } from './confirm-password/confirm-password.component';
export function tokenGetter() {
  return localStorage.getItem('access_token');
}

const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignUpComponent },
  { path: 'resetOtp', component: ResetOtpComponent },
  { path: 'confirmPassword', component: ConfirmPasswordComponent },
  {
    path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'user', pathMatch: 'full' },
      { path: 'user', component: UserDashboardComponent, canActivate: [AuthGuard] },
      { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
      { path: 'subscription', component: SubscriptionComponent, canActivate: [AuthGuard] },
      { path: 'my-plan', component: MyPlanComponent, canActivate: [AuthGuard] },
      { path: 'customer-feedback', component: CustomerFeedbackComponent, canActivate: [AuthGuard] },
      { path: 'about-carcuro', component: AboutCarcuroComponent, canActivate: [AuthGuard] },
      { path: 'report', component: SearchReportComponent, canActivate: [AuthGuard] },
      { path: 'analytics', component: AnalyticsComponent, canActivate: [AuthGuard] },
      { path: 'cleaner', component: ViewCleanerComponent, canActivate: [AuthGuard] },
      { path: 'customer-referral', component: CustomerReferralComponent, canActivate: [AuthGuard] },
      { path: 'history/:id', component: ViewWashHistoryComponent, canActivate: [AuthGuard] },
      
     

      {
        path: 'conf', component: ConfComponent, canActivate: [AuthGuard], children: [
          { path: '', redirectTo: 'manageuser', pathMatch: 'full' },
          { path: 'manageuser', component: ManageUserComponent, canActivate: [AuthGuard] },
          { path: 'manageaction', component: ManageUpdateDeleteComponent, canActivate: [AuthGuard] }
        ]
      }
    ]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  }
];

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SearchReportComponent,
    LoginComponent,
    UserDashboardComponent,
    ConfComponent,
    ManageUserComponent,
    UserActionComponent,
    ManageUpdateDeleteComponent,
    AnalyticsComponent,
    SignUpComponent,
    ProfileComponent,
    EditProfileComponent,
    AddVehicleComponent,
    SubscriptionComponent,
    MyPlanComponent,
    CustomerFeedbackComponent,
    ViewCleanerComponent,
    AboutCarcuroComponent,
    CustomerReferralComponent,
    ViewWashHistoryComponent,
    ResetOtpComponent,
    ConfirmPasswordComponent
  ],
  entryComponents: [],
  imports: [
    BrowserModule,
    PushNotificationsModule,
    ChartsModule,
    HttpClientModule,
    HttpModule,
    BrowserAnimationsModule,
    Ng4LoadingSpinnerModule.forRoot(),
    NgbModule.forRoot(),
    RouterModule.forRoot(appRoutes),
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory
    }),
    AgGridModule.withComponents([UserActionComponent]),
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatChipsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatInputModule,
    MatNativeDateModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatListModule,
    MatGridListModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule,
    MatMenuModule,
    MatTabsModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: tokenGetter/* ,
        whitelistedDomains: ['localhost:4201'],
        blacklistedRoutes: ['localhost:4201/auth', 'localhost:4201/login'] */
      }
    })
  ],
  providers: [
    AuthService,
    AuthGuard
  ],
  bootstrap: [AppComponent]
})

export class AppModule { }
