import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs {
contact = {
  name:'', 
  email:'', 
  number:'', 
  subject:'' ,
  message:''
}; 
send(form:NgForm)
{
  if(form.invalid) return; 
  console.log(this.contact);
  form.resetForm({
    name:'', 
    email:'', 
    number:'', 
    subject:'' ,
    message:''
  })
 
}
}
