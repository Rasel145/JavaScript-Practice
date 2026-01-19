let unit = 150;
let total = 0;

if(unit<= 100){
    total = unit* 5;
    console.log(total);
}else if(unit <=200){
    total = 100 * 5 + ((unit-100)*7);
    console.log(total);
}else{
    total = 100 * 5 + 100 * 7 + ((unit-200)*10);
    console.log(total);
}