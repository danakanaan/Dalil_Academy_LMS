import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../../Models/PagintedResponse';
import { CourseDto } from '../../Models/course-dto';
import { CreateCourseDto } from '../../Models/CreateCourse-dto';
import { UpdateCourseDto } from '../../Models/UpdateCourseDto';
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
@Service()

export class CourseService {
    private http = inject(HttpClient); 
    private readonly baseUrl = `${environment.apiUrl}/Course`
    constructor()
    {
        console.log('course service instance created !!');
        
    }
//http://localhost:4200
//https://localhost:7085/
//page=1&pageSize=10
getAllCourses(page:number = 1, pageSize:number=10){
  return  this.http.get<PaginatedResponse<CourseDto>>(this.baseUrl,{
    params:{
        page:page, 
        pageSize:pageSize
    }
  } ); 
}
private courses= signal<Course[]> ([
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
]); 

getCourses(){
    return this.courses.asReadonly();
}

addCourse(course:Course)
{
    this.courses.update(value=> [...value,course ]); 
}

createCourse(course:CreateCourseDto)
{
    debugger;
    return this.http.post<CourseDto>(this.baseUrl,course);
}
getCourseById(id:number)
{
    return this.http.get<CourseDto>(`${this.baseUrl}/${id}`)
}
updateCourse(id:number, course:UpdateCourseDto)
{
    return this.http.put<void>(`${this.baseUrl}/${id}` ,course); 
}
deleteCourse(id:number)
{
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
}

uploadImage(file:File)
{
    const formData = new FormData(); 
    formData.append('file', file); 
     return this.http.post<{imageUrl:string}>(`${this.baseUrl}/upload-image`, formData); 
}

}
