class  student{
//variable 
name;
id;
//inti (contructor)
constructor(name,id){
    this.name=name;
    this.id=id;
}


//method
Display()
{
    console.log(this.name);
    console.log(this.id);

}
}
let obj= new student("ravi",123);
{
    
obj.Display();
}