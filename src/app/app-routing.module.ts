import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { RegisterComponent } from './auth/register/register.component';
import { FlightBookingComponent } from './user-features/flight-booking/flight-booking.component';
import { UserBookingsComponent } from './user-features/user-bookings/user-bookings.component';
import { ViewCustomersComponent } from './admin-features/customers/view-customers/view-customers.component';
import { AddFlightComponent } from './admin-features/flights/add-flight/add-flight.component';
import { DeleteFlightComponent } from './admin-features/flights/delete-flight/delete-flight.component';
import { EditFlightComponent } from './admin-features/flights/edit-flight/edit-flight.component';
import { ViewBookingComponent } from './user-features/view-booking/view-booking.component';
import { ViewFlightComponent } from './admin-features/flights/view-flight/view-flight.component';
import { AddFlightScheduleComponent } from './admin-features/schedule/add-schedule/add-schedule.component';
import { ViewFlightScheduleComponent } from './admin-features/schedule/view-schedule/view-schedule.component';
import { AddCarrierComponent } from './admin-features/carrier/add-carrier/add-carrier.component';
import { EditCarrierComponent } from './admin-features/carrier/edit-carrier/edit-carrier.component';
import { DeleteCarrierComponent } from './admin-features/carrier/delete-carrier/delete-carrier.component';
import { ViewCarrierComponent } from './admin-features/carrier/view-carrier/view-carrier.component';
import { ViewCarrierShortComponent } from './admin-features/carrier/view-carrier-short/view-carrier-short.component';
import { ManageFlightComponent } from './admin-features/flights/manage-flight/manage-flight.component';
import { FlightDropdownComponent } from './admin-features/flights/flight-dropdown/flight-dropdown.component';
import { FlightsToScheduleComponent } from './admin-features/schedule/flights-to-schedule/flights-to-schedule.component';



// const routes: Routes = [
//   {path:'', component:HomeComponent},
//   {path: 'admin-login', component:LoginComponent },
//   {path: 'admin-dashboard', component:AdminDashboardComponent },
//   {path: 'user-login',component:LoginComponent},
//   {path:'user-dashboard/:email',component:UserDashboardComponent},
//   {path:'registration',component:RegistrationComponent},
//   {path: 'flight-booking/:userId',component:FlightBookingComponent},
//   {path: 'user-bookings/:userId',component:UserBookingsComponent},
//   {path: 'view-customer', component:ViewCustomersComponent },
//   {path:'add-flight', component:AddFlightComponent},
//   {path:'delete-flight', component:DeleteFlightComponent},
//   {path:'edit-flight', component:EditFlightComponent},
//   {path:'view-booking', component:ViewBookingComponent},
//   {path:'view-flight', component:ViewFlightComponent},
//   {path:'add-flight-schedule', component:AddFlightScheduleComponent},
//   {path:'view-flight-schedule', component:ViewFlightScheduleComponent},
//   {path:'add-carrier', component:AddCarrierComponent},
//   {path:'edit-carrier', component:EditCarrierComponent},
//   {path:'delete-carrier', component:DeleteCarrierComponent},
//   {path:'view-carrier', component:ViewCarrierComponent},
//   {
//     path: 'login',
//     loadChildren: () => import('./auth/auth.routes')
//   },
//   {
//     path: 'dashboard',
//     loadChildren: () => import('./layout/layout.routes'),
//     // canActivate: [AdminGuard]
//   },
//   { path: '', redirectTo: 'login', pathMatch: 'full' }
// ];

export const routes: Routes = [

  /* ---------- ADMIN DASHBOARD ---------- */
  {
    path: 'admin',
    component: AdminDashboardComponent,
    children: [

      /* Flights */
      { path: 'flights/add/:carrierId', component: AddFlightComponent },
      { path: 'flights/view', component: ViewFlightComponent },
      { path: 'flights/edit/:carrierId', component:FlightDropdownComponent},
      { path: 'flights/edit/flight/:flightId', component:EditFlightComponent},
      { path: 'flights/delete/:carrierId', component: DeleteFlightComponent },
      { path: 'flights/manage', component:ManageFlightComponent },
      { path: 'schedule/flight', component: FlightsToScheduleComponent },
      { path: 'schedule/flight/:flightId', component: AddFlightScheduleComponent },
      /* Carrier */
      { path: 'carrier/add', component: AddCarrierComponent },
      { path: 'carrier/view', component: ViewCarrierComponent },
      { path: 'carrier/edit', component:ViewCarrierShortComponent},
      { path: 'carrier/edit/:carrierId', component:EditCarrierComponent },
      { path: 'carrier/delete/:carrierId', component:DeleteCarrierComponent },

      /* Schedule */
      // { path: 'schedule/add', component: AddFlightScheduleComponent },
      { path: 'schedule/view', component: ViewFlightScheduleComponent },

      /* Customers */
      { path: 'customers', component: ViewCustomersComponent }
    ]
  },

  /* ---------- USER DASHBOARD ---------- */
  {
    path: 'user',
    component: UserDashboardComponent
  },
  {
    path:'login',
    component:LoginComponent
  },
  {
    path:'register',
    component:RegisterComponent
  },

  { path: '', redirectTo: 'admin', pathMatch: 'full' }
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }