import { CommonModule, UpperCasePipe } from '@angular/common';
import { Component, inject} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StatusPipe } from '../../Shared/Pipes/status-pipe';

export interface Course
{
  id:number; 
  name:string; 
  price:number; 
  category:string; 
  description:string; 
  startDate:Date;
  discoun:number; 
  isActive:boolean

}
@Component({
  imports: [CommonModule,UpperCasePipe,StatusPipe],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  private route = inject(ActivatedRoute); 
  private router = inject(Router);
  private category= this.route.snapshot.queryParamMap.get('category');
  totalRevenue: number =3.56789; 

  filterBy(selectedCategory:string)
  {
    this.category =selectedCategory; 
    this.router.navigate(['/courses'] , {
      queryParams: {
        category:selectedCategory
      }
    })
  }
  get filtedCourses():Course[] 
  {
    return this.courses.filter(c=> !this.category || c.category== this.category); 
  }

clearFilter()
{
  this.category=''; 
  this.router.navigate(['/courses']);
  // this.router.navigateByUrl()
}
goToCourseDetails(id:number){
  this.router.navigateByUrl(`/courses/${id}`)
}


  courses:Course[] = [
{
   id:1,
  name:"API",
  price:100, 
  category:'FS', 
  description:'Introduction to ASP.Net Core Web API ', 
  startDate:new Date(2026,11,15), 
  discoun:0.25, 
  isActive:true
 
}, 
{
   id:2,
  name:"Angular Development",
  price:150, 
  category:'FS', 
  description:'Introduction to Angular TS ' , 
   startDate:new Date(2026,12,7), 
   discoun:0.35, 
    isActive:false

}, 
{
   id:3,
  name:"API Testing",
  price:50.778, 
  category:'QA',
  description:'Introduction to API Testing ' ,
   startDate:new Date(2026,10,10),
   discoun:0.15 , 
    isActive:false
   
}
, 
{
   id:4,
  name:"Performance Testing",
  price:120, 
  category:'QA', 
  description:'Introduction to Performance Testing ' , 
   startDate:new Date(2026,11,20),
   discoun:0.10, 
    isActive:true

}
]
getCardClass(course:Course)
{
  return {
    'premium' : course.price >100 , 
    'discount' : course.price <=50
  }
}

getCardStyle(course:Course)
{
  return{
    'background-color': course.price> 50 ? '#fff8e1' : '#f5f5f5',
    
    'border-left' : course.price> 50 ?  '5px solid gold' : '3px solid green'
  }
}
}

