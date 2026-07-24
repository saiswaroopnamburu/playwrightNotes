class ATM{
    //Data type & Variable
    private actualpin = 1234;

    // Method
    public verifypin(expectedpin: number): void{
        if(this.actualpin == expectedpin){
            console.log("Pin verified sucessfully");
        }
            else{
                console.log("Invlaid pin");
            }

        }
    }


let obj = new ATM();
obj.verifypin(1234);
obj.verifypin(3211);
