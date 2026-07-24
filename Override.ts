class a{
    add(a:number, b:number): void{
        console.log(a+b);
        console.log("old value");
    }

}
class b extends a{
    add(a:number, b:number): void{
        console.log(a-b);
        console.log("New value");
        
    }

}
let obj = new b();
obj.add(10,20);