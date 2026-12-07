import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Layout/header/header';
import { FormsModule } from '@angular/forms';
import { Footer } from './Layout/footer/footer';


@Component({
  imports: [RouterOutlet, Header, Footer, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  
})
export class App {
  // protected readonly title = signal('Dalil_Academy_LMS');
 
  name :string ="Dana";
  course:string="Angular" ;
  salary:number =100; 
  email:string = "Dana@gmail.com";

  isDisabled=false; 
  imgUrl :string= '/assets/img/logo/logo.svg'; 

  clickCount = 0; 

  handleCount(){
    this.clickCount++;
  }

  handleChange(value:any){
    console.log(value);
    // this.name = ev.target.value; 
    if(value.length >15)
      alert('Stop Writing !!');
  }
clear(){
  this.name=""; 
  this.email=""; 
  this.salary=0; 
  this.course=""
}


}
