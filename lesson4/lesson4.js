// let students = ['A', 'B', 'C', 'D']
// duyet mang
// for (let i = 0; i < students.length; i++){
//     console.log(students[i])
// }

// cac phuong thuc tiep can voi mang
// them phan tu moi vao cuoi mang
// students.push(5, 10 )
// console.log(students)

// them phan tu moi vao vi tri bat ky co the xoa hoac khong xoa phan tu khac
// students.splice(0, 1, "yayay")
// console.log(students)

// cach cap nhat du lieu

// tim kiem phan tu
// console.log(students.indexOf('A'))
// console.log(students.indexOf('E'))

// xoa phan tu
// students.splice(0, 4)
// console.log(students)
// console.log(students.length)

// object
// let person = {
//     firstName: 'Vu',
//     lastName: 'Bao',
//     age: 15,
// }

// console.log(person.firstName)

// them khoa
// person.like = "money"
// person['occupation'] = 'developer'
// console.log(person)

// duyet object

// cau lenh dieu kien trong object
// if ('age' in person){
//     console.log(person.age)
// } else {
//     console.log('No name')
// }

// cach ngan gon hon
// 'age' in person
//     ? console.log(person.age)
//     : console.log("No name")

// cach kiem tra 2
// if (person.hasOwnProperty('gender')) {
//     console.log("Co thuoc tinh")
// }

// xoa
// delete person.age
// console.log(person)

// crud voi array va object trong lap trinh

// let hocSinh = [
//     {ten:"An", tuoi: 15, lop:"10A1"},
//     {ten:"Binh", tuoi: 14, lop:"10A2"},
//     {ten:"Chau", tuoi: 13, lop:"10A3"}
// ]

// 1. them 1 hoc sinh
// hocSinh.push({ten:'Dung', tuoi: 17, lop:'11A7'})

//2. duyet
// for (let= i = 0; i < hocSinh.length; i++){
//     console.log(hocSinh[i])
// }
// cach 2
// for (let person in hocSinh) {
//     console.log(hocSinh[person])
// }

// 3. cap nhat tuoi hoc sinh
// hocSinh[1].tuoi = 17
// console.log(hocSinh)

// 4. xoa hoc sinh khoi danh sach
// hocSinh.splice(0,1)
// console.log(hocSinh)

// DOM
// let access = document.getElementById("ls4");
// let code = access.innerHTML;
// code += " midnight";
// alert(code);
// access.innerHTML = code;

let btn = document.getElementById("bt4");
btn.addEventListener("click", () => {
  let access = document.getElementById("ls4");
  let code = access.innerHTML;
  code += " midnight";
  access.innerHTML = code;
});
