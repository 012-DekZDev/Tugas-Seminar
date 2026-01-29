
//Nomer 1
let nilai = [50,60,90,80,100,70,75,35]

for (let i = 0; i < nilai.length; i++) {
    if (nilai[i] == 100) {
        console.log(`${nilai[i]} = A+ Auto Lulus `);
    }
    else if (nilai[i] >= 90) {
        console.log(`Nilai Rata-Rata = ${nilai[i]} = A Lulus `);
    } else if(nilai[i] >= 80){
        console.log(`Nilai Rata-Rata = ${nilai[i]} = B Lulus`);
    } else if(nilai[i] >= 70){
        console.log(`Nilai Rata-Rata = ${nilai[i]} = C Lulus`);
    }
    else if(nilai[i] < 70){
        console.log("Nilai Rata-Rata = " + nilai[i] + " = D Tidak Lulus");  
    } 
}  

//Nomer 2

let daftarNamaSiswa = ["Evan", "Petir", "Bagas", "Darlius"]

for (let x = 0; x < daftarNamaSiswa.length; x++) {  
    console.log(`Tampilkan Daftar Nama Siswa ${daftarNamaSiswa[x]}`)
}

let daftarLengkapSiswa = [
    {nama : "Evan", alamat : "Serua Bojongsari", umur : 17},
    {nama : "Petir", alamat : "Pondok Petir", umur : 17},
    {nama : "Bagas", alamat : "Villa Dago Tol", umur : 16},
    {nama : "Darlius", alamat : "Depok", umur : 19},
]

for (let i in daftarLengkapSiswa) {
    console.log(`Tampilkan Daftar Lengkap Siswa = Nama : ${daftarLengkapSiswa[i].nama} , Alamat : ${daftarLengkapSiswa[i].alamat} , Umur : ${daftarLengkapSiswa[i].umur}`);
}

//Nomer 3 

let modeKesulitan = "Insane Mode";

switch (modeKesulitan) {
    case "Easy Mode":
        console.log("Kesulitan easy. Status musuh = Darah musuh lembek dan damage kecil");
        break;
        case "Medium Mode":
            console.log("Kesulitan medium. Status musuh = Darah musuh standar dan damage standar");
        break;
        case "Hard Mode":
            console.log("Kesulitan hard. Status musuh = Darah musuh tebal dan damage sakit");
        break;
        case "Insane Mode":
            console.log("Kesulitan insane. Status musuh = Darah musuh tebal, damage sakit, kecepatan lari meningkat, dan Penglihatan terbatas");
        break;
    default:
        console.log("Error pilih dengan benar");
        break;
}