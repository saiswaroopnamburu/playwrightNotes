class overload{
    //function overloading
    //method initialisation

    add (a:number, b:number):void;
    add (a:number, b:number, c:number):void;

    //method implementaiton
    add(a:number, b:number, c:number=0):void{
    console.log(a+b+c);
    }
    
}
let obj = new overload();
obj.add(10,20);
