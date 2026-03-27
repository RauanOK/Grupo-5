document.getElementById("bolsonaroAteu").addEventListener("click", function(){
const id = document.getElementById("13").value;
fetch(`https://jsonplaceholder.typicode.com/users${id}`)
.then(res => {
    if(!res.ok){
        throw new Error("usuario não encontrado");
    }
    return res.json();
})
.then(usuario => {
    const idade = Math.floor(Math.random() * 40) + 20;
    const jsonApiFormat = {
        data: {
            type: "users",
            id: usuario.id,
            attributes: {
                name: usuario.name,
                age: idade
            }
        }
    };
    const nome = jsonApiFormat.data.attributes.name;
    const idadeFinal = jsonApiFormat.data.attributes.age;

    document.getElementById("taxade").textContent =
    `Usuario ${nome} tem ${idadeFinal} anos.`;
})
.catch(() => {
document.getElementById("taxade").textContent =
"usuario não escontrando.";
});
});