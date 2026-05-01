class person{
    #id;
    #age;
    #name;
    #address;
    constructor (id,name,age,address){
    if (new.target === person){
        throw new Error("this is abstract class");        
    }
        this.#id=id;
        this.#name=name;
        this.#address=address;
        this.#age=age;
}
   get name(){return this.#name};
   set name(value){  this.#name=value;}
        
   get id(){return this.#id};
   get age(){return this.#age};

   set age(value){
    if(value<0){
        console.log("age must be positive number.")
    }
    else{
    this.#age=value;}
   }
   get address(){return this.#address};
   set address(value){this.#address=value};
    displayData() {
    return `your ID is:${this.#id} and your name:${this.#name},your age:${this.#age},your address:${this.#address}`
   }
   
}
class employee extends person{
    static #count =0;
    #salary;
    #department;
    constructor(id,name,age,address,salary,department){
        super(id,name,age,address);
        this.salary= salary; // call for set salary to check
        this.#department= department;
        employee.#count++;
    }
        static getEmployee () {
            return employee.#count;
        }
        static displayHTRules(){
        console.log('company rules: 1.discipline  2.innovation.');
    }
    
     get salary(){return this.#salary};
       set salary(value){
        if(value>0){
            this.#salary=value}
        
        else {
            console.log('number canot be negative. Enter positive number.');
        }
    }
       get department(){return this.#department};
      set department (value){this.#department=value};
      displayData(){                    //override
        return`${super.displayData()} , salary:${this.#salary}, department :${this.#department}`;
      }
}

class student extends person{
    #level;
    #gpa;
    #courses=[];
    constructor(id,name,age,address,level,gpa){
        super(id,name,age,address);
        this.#level=level;
        this.gpa=gpa; //call set func of gpa
        Object.seal(this);   //prevent inheritance
    }
    get level(){
        return this.#level;
        }
        set level(value){this.#level=value;

        }
        set gpa(value){
            if(value>4 || value<0){
                console.log('error: gpa must betmeen 0 to 4')
            }
            else{
      this.#gpa=value;}
    }
        get gpa(){
            return this.#gpa;
        }
        get courses(){
            return this.#courses;
        }
        addCorses(courses){
            this.#courses.push(courses);
        }

         displayData(){                    //override
            const coursesInfo = this.#courses.length > 0 
            ? ` Courses: [${this.#courses.map(c => c.name).join(', ')}]` : '';
        return`${super.displayData()} , level: ${this.#level}, your GPA:${this.#gpa}`;
      }
      updateDate (level=null,gpa=null){
        if(level !==null&& gpa!==null){
            this.level=level;
            this.gpa=gpa;
        }
        else{
            console.log("no imformation to update.");
        }
      }
}
 class Course{
    #code;
    #name;
    #credit;
    constructor(code,name,credit){
        this.#code=code;
        this.#name=name;
        this.#credit=credit;
    }
    get code(){return this.#code;}
    set code(val){this.#code=val;}

    get credit(){return this.#credit;}
    set credit(val){this.#credit=val;}

    get name(){return this.#name;}
    set name(val){this.#name=val;}
     displayCousres(){
        return `course:${this.#name} (${this.#code}) :credit: ${this.#credit} `;
     }
 }
 const employeemixin={
    showsalary(){
        return` current salary is ${this.salary}`
    },
    increacesalary (val){
   this.salary+=val;
   console.log(`salary increace by ${val}, new salary:${this.salary}`);
    }
 };
 Object.assign(employee.prototype, employeemixin);


 const scientificDepartment={   //Literal Object 
name:'computer science department'
,location:'building A',
 address:{
  city:'cairo',
street:'university street',
zipcode:"1234",

 },
displayinfo() {
    console.log("=== Scientific Department Information====");
    console.log(`name:${this.name}`);
    console.log(`Location: ${this.location}`);
    console.log(`Address: ${this.address.city}, ${this.address.street}, ZIP: ${this.address.zipcode}`);
}
};
// test class person
console.log('test abstract class');
try {
    const person = new Person(1, "Test", 25, "Cairo");
} catch (error) {
    console.log( error.message);  
}
console.log('------------------------');
const emp1 = new employee(101, "mariam mahmoud", 28, "Cairo", 5000, "IT");
const emp2 = new employee(102, "Sara Ali", 25, "Giza", -4500, "HR");
console.log(emp1.displayData());
console.log(emp2.displayData());
employee.displayHTRules();
console.log(`Total Employees: ${employee.getEmployee()}`);

emp1.showsalary();
emp1.increacesalary(500);
console.log('-------------------------------');
const stu1= new student(201,"malak",20,"alex",30,3.8);
console.log(stu1.displayData());
console.log('-------------');

function createEmployee(id, name, age = 25, address = "Unknown", salary = 3000, department = "General") { //simulate overloading
    return new employee(id, name, age, address, salary, department);
}
const emp3 = createEmployee(103, "Mona"); //id, name
const emp4 = createEmployee(104, "Tarek", 30, "Luxor");
console.log(emp3.displayData());
console.log(emp4.displayData());
console.log('---------------------');

try {
    class GraduateStudent extends Student {  //try inheritance student
        constructor(id, name, age, address, level, gpa) {
            super(id, name, age, address, level, gpa);
        }
    }
    const grad = new GraduateStudent(301, "Test", 24, "Cairo", 5, 3.5);
} catch (error) {
    console.log(" Student class is sealed using Object.seal() - inheritance is restricted");
}

const course1 = new Course("CS101", "Introduction to Programming", 3);
const course2 = new Course("CS102", "Data Structures", 4);
const course3 = new Course("MATH201", "Calculus II", 3);

stu1.addCorses(course1);
stu1.addCorses(course2);
stu1.addCorses(course3);
console.log(stu1.displayData());

stu1.courses.forEach(course => {
    console.log(course.displayCousres());
});


emp1.showsalary();
emp1.increacesalary(1000);

/* 1.difference between static and member method:
static: called by class named.ex: employee.displayHTRules()
member: called by instance. ex:emp1.displayData()
2. why seter/geter better : read only access, Validation, encapsulation.
3. how make abstract class in js: use( new.target=== class name ) in constructor.
4.Can we overload in JavaScript: no , but we can simulate it .
5.Sealed class in JavaScript: use (Object.seeal())to prevent inhre
6.Interface vs Abstract Class:in js no interface,use abstract class
7.Interface vs Abstract Class:Simpler, no instantiation needed, good for single-use configs*/