import { Routes } from '@angular/router';

import { TripListing } from './trip-listing/trip-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { AddTrip } from './add-trip/add-trip';
import { Login } from './login/login';

export const routes: Routes = [
  {
    path: '',
    component: TripListing
  },
  {
    path: 'edit-trip',
    component: EditTrip
  },
  {
    path: 'add-trip',
    component: AddTrip
  },
  {
    path: 'login',
    component: Login
  }
];