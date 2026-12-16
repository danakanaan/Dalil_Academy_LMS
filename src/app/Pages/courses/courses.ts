import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from '../../Core/Services/course-service';
import { CourseDto } from '../../Models/course-dto';
import { CourseCard } from '../../Shared/Components/course-card/course-card';

@Component({
  imports: [CurrencyPipe, CourseCard],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses implements OnInit, OnDestroy {

  private courseService = inject(CourseService);
  private router = inject(Router);
  private timer!:ReturnType<typeof setInterval>; 
  courses = signal<CourseDto[]>([]);

  ngOnInit(): void {
    this.loadCourses();
    this.timer = setInterval(()=>{
      console.log('Running ...');
      
    }, 1000) 
  }
ngOnDestroy(): void {
  clearInterval(this.timer); 
  console.log('component Destroyed !! ');
  
}
  loadCourses() {
    this.courseService.getAllCourses(1, 6).subscribe({
      next: (response) => {
        this.courses.set(response.items);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  goToCourseDetails(id: number) {
    this.router.navigateByUrl(`/courses/${id}`);
  }

  test(id:number)
  {
    console.log(id);
    
  }
}