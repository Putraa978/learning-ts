let nama: string = "Dolan"
let umur: number = 19;
let isStudent : boolean= true;

console.log(`Nama: ${nama}`);
console.log(`Umur: ${umur}`);
console.log(`Apakah mahasiswa: ${isStudent}`);

let hobi: string[] = ["Menulis", "Menggambar", "Memasak"];
console.log (`nama: ${nama} memiliki hobi: ${hobi[0]}`);

if (umur <= 20){
    console.log(`${nama} underage`);
} else {
    console.log(`${nama} is an adult`);
}

let hari: string = "Selasa";

switch(hari) {
    case "Senin":
        console.log("weekday");
        break;
    case "Jum'at":
        console.log("before weekend");
        break;
    default:
        console.log("weekend");
}

for (let i = 0; i < hobi.length; i++){
    console.log(`Hobi ke-${i + 1} : ${hobi[1]} `);
}

function tambah (a: number, b: number): number{
    return a + b;
}

let hasil = tambah (4, 5);
console.log(`hasil penjumlahan : ${hasil}`);