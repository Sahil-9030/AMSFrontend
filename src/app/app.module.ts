import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AdminDashboardComponent } from './layout/admin-dashboard/admin-dashboard.component';
import { RegisterComponent } from './auth/register/register.component';
import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
import { FooterComponent } from './footer/footer.component';
import { DeleteFlightComponent } from './admin-features/flights/delete-flight/delete-flight.component';
import { AddFlightComponent } from './admin-features/flights/add-flight/add-flight.component';
import { ViewCustomersComponent } from './admin-features/customers/view-customers/view-customers.component';
import { EditFlightComponent } from './admin-features/flights/edit-flight/edit-flight.component';
import { ViewFlightComponent } from './admin-features/flights/view-flight/view-flight.component';
import { AddCarrierComponent } from './admin-features/carrier/add-carrier/add-carrier.component';
import { EditCarrierComponent } from './admin-features/carrier/edit-carrier/edit-carrier.component';
import { DeleteCarrierComponent } from './admin-features/carrier/delete-carrier/delete-carrier.component';
import { ViewCarrierComponent } from './admin-features/carrier/view-carrier/view-carrier.component';
import { AddFlightScheduleComponent } from './admin-features/schedule/add-schedule/add-schedule.component';
import { ViewFlightScheduleComponent } from './admin-features/schedule/view-schedule/view-schedule.component';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { RouterLink, RouterOutlet } from '@angular/router';
import { jwtInterceptorInterceptor } from './core/interceptors/jwt-interceptor.interceptor';
import { UserDashboardComponent } from './layout/user-dashboard/user-dashboard.component';
import { UserBookingsComponent } from './user-features/user-bookings/user-bookings.component';
import { ViewBookingComponent } from './user-features/view-booking/view-booking.component';
import { CommonModule } from '@angular/common';
import { ViewCarrierShortComponent } from './admin-features/carrier/view-carrier-short/view-carrier-short.component';
import { ManageFlightComponent } from './admin-features/flights/manage-flight/manage-flight.component';
import { FlightDropdownComponent } from './admin-features/flights/flight-dropdown/flight-dropdown.component';
import { FlightsToScheduleComponent } from './admin-features/schedule/flights-to-schedule/flights-to-schedule.component';

// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
// import { HomeComponent } from './home/home.component';
// import { AdminLoginComponent } from './admin-login/admin-login.component';
// import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
// import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
// import { UserLoginComponent } from './user-login/user-login.component';
// import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
// import { RegistrationComponent } from './registration/registration.component';
// import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
// import { FooterComponent } from './footer/footer.component';
// import { UserBookingsComponent } from './user-bookings/user-bookings.component';
// import { FlightBookingComponent } from './flight-booking/flight-booking.component';
// import { ViewCustomerComponent } from './view-customer/view-customer.component';
// import { AddFlightComponent } from './add-flight/add-flight.component';
// import { DeleteFlightComponent } from './delete-flight/delete-flight.component';
// import { ViewBookingComponent } from './view-booking/view-booking.component';
// import { EditFlightComponent } from './edit-flight/edit-flight.component';
// import { ViewFlightComponent } from './view-flight/view-flight.component';
// import { AddFlightScheduleComponent } from './add-flight-schedule/add-flight-schedule.component';
// import { ViewFlightScheduleComponent } from './view-flight-schedule/view-flight-schedule.component';

// import { AddCarrierComponent } from './add-carrier/add-carrier.component';
// import { EditCarrierComponent } from './edit-carrier/edit-carrier.component';
// import { DeleteCarrierComponent } from './delete-carrier/delete-carrier.component';
// import { ViewCarrierComponent } from './view-carrier/view-carrier.component';
// import { authInterceptor } from './auth.interceptor';
// import { RouterLink, RouterOutlet } from '@angular/router';
// import { LoginComponent } from './auth/login/login.component';
// import { AddScheduleComponent } from './admin-features/schedule/add-schedule/add-schedule.component';
// import { ViewScheduleComponent } from './admin-features/schedule/view-schedule/view-schedule.component';
// import { ViewCustomersComponent } from './admin-features/customers/view-customers/view-customers.component';



@NgModule({
  declarations: [
  
  
  
  ],
  imports: [
    FlightsToScheduleComponent,
    FlightDropdownComponent,
    ManageFlightComponent,
    ViewCarrierShortComponent,
    BrowserModule,
    FormsModule,
    CommonModule,
    AppRoutingModule,
    HttpClientModule,
    RouterOutlet, 
    RouterLink,
    AppComponent,
    HomeComponent,
    AdminDashboardComponent,
    // UserLoginComponent,
    // UserDashboardComponent,
    // RegistrationComponent,
    RegisterComponent,
    AdminNavbarComponent,
    FooterComponent,
    // UserBookingsComponent,
    // FlightBookingComponent,
    ViewCustomersComponent,
    AddFlightComponent,
    DeleteFlightComponent,
    // ViewBookingComponent,
    EditFlightComponent,
    ViewFlightComponent,
    AddFlightScheduleComponent,
    ViewFlightScheduleComponent,
    AddCarrierComponent,
    EditCarrierComponent,
    DeleteCarrierComponent,
    ViewCarrierComponent,
    // LoginComponent,
    ViewCustomersComponent,
    UserDashboardComponent,
    UserBookingsComponent,
    ViewBookingComponent,
    AdminNavbarComponent,
    FooterComponent
  
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptors([jwtInterceptorInterceptor]))
  ]
})
export class AppModule { }