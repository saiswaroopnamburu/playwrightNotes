interface playwright{
    openapplication(): void;
    closeapplication(): void;
}

interface selenium{
    openapplication(): void;
    closeapplication(): void;

}
class Tester1_chrome implements playwright, selenium{
    openapplication(): void{
        console.log("chrome application opend");
        
    }
    closeapplication(): void {
        console.log("chrome application closed");
        
    }
}
class Tester2_Firefox implements playwright, selenium{
    openapplication(): void {
        console.log("Firefox application opend");
        
    }
    closeapplication(): void {
        console.log("firefox application closed");
        
    }
}
let Tester1 = new Tester1_chrome();
Tester1.openapplication();
Tester1.closeapplication();
console.log("#############");
let Tester2 = new Tester2_Firefox();
Tester2.openapplication();
Tester2.closeapplication();

