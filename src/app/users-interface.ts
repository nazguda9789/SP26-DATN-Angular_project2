import { email } from "@angular/forms/signals";

  export interface User {
    email: string;
    password: string;
    loggedIn?: boolean;
  }



  export const users = [{
    email: 'admin@gmail.com',
    password: 'admin@123',
    loggedIn: false,
  },
    {
      email: 'user@gmail.com',
      password: 'user@123',
      loggedIn: false
  }

];
