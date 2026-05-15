import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  protected readonly title = signal('User Registration');

  // Register Variables
  regname = '';
  regemail = '';
  regpassword = '';

  // Login Variables
  loginemail = '';
  loginpassword = '';

  // Profile Variables
  profilename = '';
  profileemail = '';

  // Register Function
  register(name:string,email:string,password:string)
  {
    this.regname = name;
    this.regemail = email;
    this.regpassword = password;

    localStorage.setItem("name",name);
    localStorage.setItem("email",email);
    localStorage.setItem("password",password);

    alert("Registration Successful");
  }

  // Login Function
  login(email:string,password:string)
  {
    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    if(email == storedEmail && password == storedPassword)
    {
      alert("Login Successful");

      this.profilename = localStorage.getItem("name") || '';
      this.profileemail = storedEmail || '';
    }

    else
    {
      alert("Invalid Login");
    }
  }

} 
