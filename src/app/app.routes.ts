import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { NotFound } from './Pages/not-found/not-found';


export const routes: Routes = [
    //http://localhost:4200/
    {path:'',component:Home}, 
    {path:'contact' , 
    loadComponent:()=>import('./Pages/contact-us/contact-us').then(m=>m.ContactUs)


    }, 
    // {path:'about', component:AboutUs},
    {
    path:'about' ,   
    loadComponent:()=>import('./Pages/about-us/about-us').then(m=>m.AboutUs)

},
    {path:'courses',
        loadComponent:()=>import('./Pages/courses/courses').then(m=>m.Courses)
    },

    {path:'courses/:id',
    loadComponent:()=>import('./Pages/course-details/course-details').then(m=>m.CourseDetails), 
    loadChildren:()=>import('./Pages/course-details/course-details.routes').then(m=>m.CourseDetailsRoutes)

    },

       {
  path: 'admin',
  loadChildren: () =>
    import('./Pages/Admin/admin.routes')
      .then(m => m.adminRoutes)
},

    {path:'**' ,component:NotFound}
];
