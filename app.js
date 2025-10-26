/*
sayı/2 mantığımızı ile çalışır
1 olursa dur
stringle tanımla
numbera cevir
stringe cevir
sayıyı 2 ye bol
kalanı al
while dongusu



*/
decimalToBinary(10);

function decimalToBinary(number) {
   binary ="";
   while (true) {
    binary+=(number % 2).toString();
    number = Math.floor(number / 2);
    if (number === 1){
        binary+= "1";
        break;
    }
    }
    let result = reverse(binary);
    console.log(result);


} 


function reverse(binary) {
    let reversedBinary = "";
    for (let i = binary.length - 1; i >= 0; i--) {
        reversedBinary += binary.charAt(i);
    }
    return reversedBinary;
}