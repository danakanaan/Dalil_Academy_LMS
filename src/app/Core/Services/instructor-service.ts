import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../../Models/PagintedResponse';
import { InstructorDto } from '../../Models/InstructorDto';

@Service()
export class InstructorService {
    private http= inject(HttpClient); 
        private readonly baseUrl = `${environment.apiUrl}/Instructor`
    
    getAllInstructor(page =1, pageSize=10){
   return this.http.get<PaginatedResponse<InstructorDto>>(this.baseUrl,
        {
            params:{page, pageSize}
        }

     )
    }


}
