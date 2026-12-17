export interface CreateCourseDto{
    title:string, 
    price:number, 
    instructorId:number, 
    imageUrl ?:string|null
}