import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder,ReactiveFormsModule, Validators } from '@angular/forms';
import { englishOnly } from '../../Valid/english-only';
import {MAT_DIALOG_DATA, MatDialog, MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { InstructorService } from '../../../Core/Services/instructor-service';
import { InstructorDto } from '../../../Models/InstructorDto';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { CreateCourseDto } from '../../../Models/CreateCourse-dto';
import { CourseService } from '../../../Core/Services/course-service';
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

    }
    else {
        this.loadInstructor(); 
    }

  
  }

  private fb= inject(FormBuilder); 
  private instructorService = inject(InstructorService);
  private courseService = inject(CourseService) ;

// form = new FormGroup({
//   title:new FormControl('', {
//     nonNullable:true, 
//     validators: [Validators.required, Validators.minLength(3), Validators.maxLength(200)] 
//   }), 
//   price:new FormControl(0, {
//       nonNullable:true, 
//       validators:[Validators.required, Validators.min(0)]
//   }), 
//   InstructorId:new FormControl(0, {
//       nonNullable:true, 
//       validators:[Validators.required, Validators.min(1)]
//   })
// })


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

submit(){
  if(this.form.invalid) 
  {
    this.form.markAllAsTouched();
 return; 
  }
   const formValue = this.form.getRawValue(); 
   const course : CreateCourseDto ={
    title:formValue.title, 
    price:formValue.price, 
    instructorId:formValue.instructorId
   }
   debugger;
  this.courseService.createCourse(course).subscribe({
    next:(response)=>
    {
      console.log('Course Created Successfully ', response);
      
    }, error: (error)=>{
      console.log('Error :' , error);
      
    }
  })
   
  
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



}
