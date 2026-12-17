import { Component, inject, OnInit, signal, TemplateRef } from '@angular/core';
import { CourseService } from '../../../Core/Services/course-service';
import { CourseDto } from '../../../Models/course-dto';
import { SectionCard } from '../../../Shared/Components/section-card/section-card';
import { CourseForm } from '../../../Shared/Components/course-form/course-form';
import { RouterLink } from '@angular/router';
import { MatDialog, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { error } from 'console';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [SectionCard, CourseForm, RouterLink, MatButtonModule, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose],
  selector: 'app-manage-courses',
  styleUrl: './manage-courses.css',
  templateUrl: './manage-courses.html',
})
export class ManageCourses  implements OnInit{
  ngOnInit(): void {
    this.loadCourses(); 
  }
private courseService = inject(CourseService); 
readonly dialog = inject(MatDialog);
courses = signal<CourseDto[]>([]);
currentPage = signal(1); 
pageSize = signal(10); 
totalCount = signal(0); 
totalPages = signal(0); 
readonly apiOrigin = new URL(environment.apiUrl).origin; // https://localhost:7085/
loadCourses(){
  this.courseService.getAllCourses(this.currentPage(),this.pageSize() ).subscribe({
    next:(response)=>{  
      console.log(response);
      
      this.courses.set(response.items); 
      this.currentPage.set(response.page); 
      this.totalCount.set(response.totalCount); 
      this.totalPages.set(response.totalPages); 

    }, 
    error: (error) =>{
      console.log(error);
      
    }
  })
}

nextPage(){
  // current page =+1 
  if(this.currentPage() < this.totalPages())
  {
    this.currentPage.update(page => page+1); 
    this.loadCourses(); 
  }


}

previousPage(){
  if(this.currentPage()>1)
  {
    this.currentPage.update(page=>page-1); 
    this.loadCourses()
  }

}
  openDialog() {
    const dialogRef = this.dialog.open(CourseForm,{
      width:'550px', 
      data:{
        mode:'create'
      }
    })
    dialogRef.afterClosed().subscribe(result =>{
      if(result==true)
        this.loadCourses(); 
    })

  }

  openUpdateDialog(id:number){
   const dialogRef= this.dialog.open(CourseForm,{
      width:'550px', 
      maxWidth:'95vw', 
      data:{
        mode:'edit', 
        id:id
      }
    })

    dialogRef.afterClosed().subscribe(result =>{
      if(result==true)
        this.loadCourses(); 
    })

    
    
  }

  deleteCourse(id:number)
  {
    debugger; 
    this.courseService.deleteCourse(id).subscribe({
      next:()=>{
        console.log('Course Deleted Successfully');
        this.loadCourses(); 
        
      }, 
      error:(error)=>{
        console.log(error);
        
      }
    })
  }
confirmDialog(id:number, tamplete:TemplateRef<any>)
{
  const dialogRef = this.dialog.open(tamplete, {
    width:'400px'
  }); 
  dialogRef.afterClosed().subscribe((result=>{
    if(result == true)
      this.deleteCourse(id); 
  }))
}
}


