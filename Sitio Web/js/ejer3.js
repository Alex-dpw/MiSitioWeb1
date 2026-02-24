var btn=document.getElementById('suma')
btn=addEventListener('click',suma)

function suma(e){
    e.preventDefault()
    var n = parseFloat(document.querySelector('#numero').value)
    var resultado = document.querySelector('#re')
    let s=0;
    console.log(n)
    for(var i=1; i<=n; i++){
        s=s+i
    }
    console.log('la suma es '+s)
   resultado.textContent= 'la Suma es: '+s
}