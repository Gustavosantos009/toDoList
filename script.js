let list_tarefa = ["casa", "test"]
var btn_add = document.getElementById("btn_add")
var btn_delete = document.getElementById("btn_delete")
var list = document.getElementById("list")



btn_add.addEventListener("click", () => {
    var valorInput = document.getElementById("tarefa").value;

    if (valorInput != "") {
        var li = document.createElement("li")

        li.innerHTML = valorInput + '<span  onclick= "deletar(this)" > X </span>'

        list.appendChild(li)
    }
});

function deletar(li) {
    li.parentElement.remove();
}