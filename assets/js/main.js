//task1
function PowerOfTwo (num){
    if (num < 1) return "num is not pow of 2"

    while(num>1){
        if (num%2!=0){
            return "num is not pow of 2"
        }
        num = num/2;
    }
    return "num is pow of 2"
} // ele bilin ki num hemise birden boyuk olduqca numun yeni qiymeti evvelki bol 2 olarsa demeli quvvet olur.
// ama qaliq qalirsa olmayacaq ve 1den kicik, 1 vs olarsa da olmur.

//task2
function Composite(number){
if (number<=3) return "number is not composite"
for (let i=4; i<number; i++){
    if (num%2==0) return "number is composite"
}
return "number is not composite"
} //3den kicik murekkeb eded yoxdu deye men ucden basladim ve bele de sert elave elemek olar ki
// 1 ne murekkeb ne saddi ama elemirem ehhhh

//task3
function Digit(num){
    let count=0;
    while (num>0){
        num =(num-num%10)/10
        count++;
    }
}//burda da mertebe sayina gore count veririk ve 0dan boyuk olduqca ozunden oz ededinin sonuncusun
// cixaririq ve  ona da bloluruk ki sonuncunun sonu olmasin uje
