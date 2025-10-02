function calcular(){
    let resp = document.getElementById("respostaID");
    let num = parseInt(document.getElementById("numID").value, 10);
    let sign = document.getElementById("selectID").value;
    let num2 = parseInt(document.getElementById("num2ID").value, 10);

    if (Number.isInteger(num) && Number.isInteger(num2)){
        if (sign == "+"){
            sum = num + num2;
        } else if (sign == "-"){
            sum = num - num2;
        } else if (sign == "*" || sign == "x" || sign == "X") {
            sum = num * num2;
        } else {
            sum = num / num2;
            sum = Math.floor(sum);
        }

        document.getElementById("numID").style.display = "none";
        document.getElementById("num2ID").style.display = "none";
        document.getElementById("selectID").style.display = "none";
        document.getElementById("clearID").style.display = "none";
        document.getElementById("buttonID").style.display = "none";
        document.getElementById("returnID").style.display = "inline";

        resp.style.display = "block";
        resp.innerText = "A resposta é: "+ sum;
    } else {
        document.getElementById("numID").value = '';
        document.getElementById("num2ID").value = '';
        document.getElementById("selectID").value = '';
        window.alert("Tente Números! 😉");
    }
}

function clearEntrys(){
    document.getElementById("numID").value = '';
    document.getElementById("num2ID").value = '';
    document.getElementById("selectID").value = '';
}

function retrieveData(){
    sum = 0;
    document.getElementById("numID").value = '';
    document.getElementById("num2ID").value = '';
    document.getElementById("selectID").value = '+';
    document.getElementById("numID").style.display = "inline";
    document.getElementById("num2ID").style.display = "inline";
    document.getElementById("selectID").style.display = "inline";
    document.getElementById("clearID").style.display = "inline";
    document.getElementById("buttonID").style.display = "inline";
    document.getElementById("respostaID").style.display = "none";
    document.getElementById("returnID").style.display = "none";
}