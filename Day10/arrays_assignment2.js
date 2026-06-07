//Assignment 9 search elements
//write a function to check whether 25 exist in [10,20,30]

let number = [10,20,30]
function nameExist()
{
    let found = false

for (i=0; i<number.length; i++){
    if(number[i]===25){
    
       // console.log("Yessss number exist")
       found= true
    
    }
}

    if (found ===true){
        console.log("yess number exists")
    }else{
        console.log ("Nooo number dont exist")
    }

}

nameExist()