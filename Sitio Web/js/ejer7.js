var btn = document.querySelector('#btn')
btn = addEventListener('click' , divisores)
function divisores(e){
    e.preventDefault()
    var num = parseInt(document.querySelector(' #num').value)
    var resultado =document.querySelector('#resultado')
    var con = 1
    while(con <= num){
        if (num % con == 0){
            resultado.innerHTML=resultado.innerHTML+"<h4> El Numero es  Divisible entre "+con+"</h4>"
        }
        con++;
    }
}