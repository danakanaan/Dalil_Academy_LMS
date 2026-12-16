import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { CourseService } from '../../Core/Services/course-service';
import { Header } from '../../Layout/header/header';
import { Footer } from '../../Layout/footer/footer';


@Component({
  imports: [CommonModule, Header, Footer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home implements OnInit {
  private courseService = inject(CourseService); 
courses = this.courseService.getCourses(); 

  ngOnInit(): void {
    setTimeout(()=>{
    this.count.set(10) ; 
    console.log(this.count);
    
    },3000 )
  }
  // count :number  = 0 ; 
  count = signal(0); 
  increment(){
   this.count.update(value=> value + 1); 
  }
  reset(){
    this.count.set(0); 
  }
}
