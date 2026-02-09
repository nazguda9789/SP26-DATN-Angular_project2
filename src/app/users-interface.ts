  export interface User {
    email: string;
    password: string;
    loggedIn?: boolean;
  }



  export const users = [{
    email: 'admin@gmail.com',
    password: 'admin@123',
    loggedIn: false
  }];
