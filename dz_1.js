for (let i = 1; i <= 5; i++) {
    let name = +prompt('Ismingizni kiriting')
    let age = +prompt('Yoshingizni kiritng')
    let object = {
        name: name,
        age: age
    }


    console.log(`Foydalanuvchi:${i}`);
    console.log(`Ismi:${name}`);
    console.log(`Yoshi:${age}`);
}
