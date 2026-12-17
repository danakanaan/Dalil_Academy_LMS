import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder,ReactiveFormsModule, Validators } from '@angular/forms';
import { englishOnly } from '../../Valid/english-only';
import {MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { InstructorService } from '../../../Core/Services/instructor-service';
import { InstructorDto } from '../../../Models/InstructorDto';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { CreateCourseDto } from '../../../Models/CreateCourse-dto';
import { CourseService } from '../../../Core/Services/course-service';
import { UpdateCourseDto } from '../../../Models/UpdateCourseDto';
import { error, log } from 'console';
@Component({
  imports: [ReactiveFormsModule,MatFormFieldModule, MatSelectModule,JsonPipe, MatButtonModule , MatDialogModule],
  selector: 'app-course-form',
  styleUrl: './course-form.css',
  templateUrl: './course-form.html',
})
export class CourseForm implements OnInit {
  ngOnInit(): void {
    if(this.isEdit)
    {
      this.form.controls.instructorId.disable(); 
      if(this.data.id !=undefined)
      {
        this.loadCourse(this.data.id); 
      }

    }
    else {
        this.loadInstructor(); 
    }

  
  }

  private fb= inject(FormBuilder); 
  private instructorService = inject(InstructorService);
  private courseService = inject(CourseService) ;
  private dialogRef= inject(MatDialogRef<CourseForm>)
  
  imageUrl:string|null = null ; 
  loadCourse(id:number){
    this.courseService.getCourseById(id).subscribe({
      next : (response)=>{
        this.form.patchValue({
          title:response.title, 
          price:response.price
        })
        this.imageUrl = response.imageUrl
      }, 
      error:(error)=>{
        console.log(error);
        
      }
    })

  }

form = this.fb.nonNullable.group({
  title :['', 
    [Validators.required, Validators.minLength(3), Validators.maxLength(200),
       englishOnly()
    ]
  ], 
  price: [0, [Validators.required, Validators.min(0)]], 
  instructorId: [0,[Validators.required, Validators.min(1) ]]
})


setValue():void{
  this.form.setValue({
    title:'Angular Course', 
    price:100, 
    instructorId:1
  })
}

patchValue():void{
  this.form.patchValue({
    price:150
  })
}
restForm():void{
  
  this.form.reset();
}

saveCourse(){
  const formValue = this.form.getRawValue(); 
  if(this.isEdit)
  {
    const course : UpdateCourseDto ={
    title:formValue.title, 
    price:formValue.price, 
    imageUrl:this.imageUrl
   }; 
  if(this.data.id ==undefined)
    return;     
  
  this.courseService.updateCourse(this.data.id, course).subscribe({
    next:(response)=>{
      console.log('Course Updated Successfully ');
      this.dialogRef.close(true)
      
    }, 
    error:(error)=>{
      console.log('Error');
      
    }
  })
}
else {
  const course : CreateCourseDto ={
    title:formValue.title, 
    price:formValue.price, 
    instructorId:formValue.instructorId, 
    imageUrl:this.imageUrl
   }
   debugger;
  this.courseService.createCourse(course).subscribe({
    next:(response)=>
    {
      console.log('Course Created Successfully ', response);
      this.dialogRef.close(true)
      
    }, error: (error)=>{
      console.log('Error :' , error);
      
    }
  })
}

}



submit(){
  if(this.form.invalid) 
  {
    this.form.markAllAsTouched();
 return; 
  }
if(this.selectedFile)

{
  this.courseService.uploadImage(this.selectedFile)
  .subscribe({
    next : (response)=>{
      this.imageUrl = response.imageUrl; 
      this.saveCourse();

    }, 
    error: (error)=>{
      console.log(error);
      
    }
  })
}

  else {
    this.saveCourse();
  }
  
}

disableInstructor():void{
this.form.controls.instructorId.disable(); 
}
instructors =signal<InstructorDto[]>([]); 
loadInstructor(){
  this.instructorService.getAllInstructor().subscribe({
    next:(response)=>{
      this.instructors.set(response.items); 
   

    }, 
    error:(error) =>{
      console.log(error);
      
    }
  }) ; 
  
}



data=inject<{
  mode:'create' | 'edit'; 
  id?: number
}>(MAT_DIALOG_DATA)
isEdit = this.data.mode == 'edit'; 


selectedFile : File | null =null;
onFileSelected(event: Event)
{
  const input = event.target as HTMLInputElement;
 console.log(input);
this.selectedFile= input.files?.[0]??null ; 
console.log(this.selectedFile);


  
}

}
