class A {
 sureshit(): void{
    console.log("welcome to single level inheritance.");

 }   
}
class B extends A{
    sureshit1(): void{
        console.log("inheritance");
    }
}
let obj = new B();
obj.sureshit();
obj.sureshit1();
