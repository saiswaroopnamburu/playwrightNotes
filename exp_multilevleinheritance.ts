{
    class A{
        a:number=10;
        b:number=20;
        m1():void {
            console.log("M1 calling")
        }
    }
    class B extends A{
        c:number = 30;
        d:number = 40;
        m2(): void{
            console.log("M2 calling");
                   
        }
    }
    class c extends B{
        m3() : void{
            console.log("M3 calling");
            console.log(this.a + this.b);
            console.log(this.c + this.d);
            
        }
    }
    let obj = new c();
    obj.m1();
    obj.m2();
    obj.m3();

}