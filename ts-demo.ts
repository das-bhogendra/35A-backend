let message = "HELLO";
let message2 ="TypeScript";
console.log(message,message2);
// message=1;// auto
//message2 = true //error -type enforced
// Primirtive type

 let booleanVar: boolean =true;
 let numbrerVar: number =42;
 let stringVar: string ="TypeScript";
 let nullVar: null =null;
 let undefinedVar: undefined =undefined;
 let symbolVar: symbol =Symbol("unique");

 //any and unknown types
 let anyVar: any ="10";
 anyVar = anyVar + 1; //no error

 let unknownVar: unknown ="10";
 // unknownVar = unknownVar +1; //error
 // any type can be used for any operation
 console.log("End of file");
 // array/tuples

 let scores: number[] =[90,80,70];
 let userData: [string, number] =["Alice",25]; // tuple
 // userData[0]=1; //error
 console.log("Scores:",scores);
 //Union
 let age: number | string =25; //cab be either
 console.log(age)
 age = "thirty"
 console.log(age)
 //age = false //error
 console.log("end of file")

 // function with types

 function add(num1:number, num2:number):string{
    let sum: number = num1+num2;
    return `Sum is ${sum}`;
 }

 let result: String = add(10,20);
 console.log(result);
 const greet = (name:string ="Guest"):void=>{
    console.log(`hello, ${name}`);
 }
 greet();//name optional
 greet("Bob");
 //greet(123):// error
 //Objective types
  let person: {name:string,age: number};
  person ={name:"charlie",age:28};
  console.log(person)

  //2.Interface
  interface Product{
    id: number;
    name:string;
    price: number;
    description?: string; // optional
  }
  let product1: Product={id:1, name:"laptop",price:99.99};
  console.log(product1)

  //3.Type ALiases
  type Student = {
    id:number;
    name:string;
    product?: Product;// optional
  }
  let student1:Student={id:101, name:"David"};
  console.log(student1)

  //Generics
  //Datatype injection at runtime
  function identity<T>(arg:T):T{
    return arg;
  }
  let output1:string=identity<string>("hello Generics");
  let output2:number = identity<number>(1234);
  console.log(output1,output2);


  // differ from any as it preserve type information
  
  enum Direction{
    ADMIN,
    USER,
    GUEST
  }
  let userRole: Direction =Direction.USER;
  console.log(userRole);//1
  console.log(Direction(userRole));// USER
  //compare usercase

  console.log(userRole==Direction.USER)//
  let usrROle: string ="USER";
  console.log(usrRole =="User") //inconsitant prone to typo and mistake

  let user2: Partial<User> = {id:2};//
  console.log(user2)

  let user3:Reandonly<User> = {id:3, name:"Frank",role:Direction.GUEST};
  // user3.name ="New Name" // error - randomly
  console.log(user3)

  // Tasks
  // Create enum for acrbType:Sedian,SUV,Truk,Coupe.
  // create a type CarModel.
  // - name:string,description:string
  //Create an interface for a Car with propeties:
  //make: string or number, model:carModel,
  //year:number,
  //type:CarType, and
  //isElectric(optional) boolean or number or string
  //

  


