var btn = document.getElementById('calcular')
btn = addEventListener('click', calcular)
function calcular(e){
    e.preventDefault()
    var a = parseFloat(document.querySelector('#valora').value)
    var b = parseFloat(document.querySelector('#valorb').value)
    var c = parseFloat(document.querySelector('#valorc').value)
    var resultado = document.querySelector('.resultado1')
    var resultado1 = document.querySelector('.resultado2')
    var d = (b*b)-(4*a*c)
    var raiz = Math.sqrt(d)

    if (d == 0){
        var r = -b / (2*a)
        console.log(r)
        console.log(r)
        resultado.textContent = 'x1 = '+r
        resultado1.textContent = 'x2 = '+r
    }
    else if (d > 0){
        var r = -b + raiz/ (2*a)
        var r1 = -b - raiz/ (2*a)
        resultado.textContent = 'x1 = '+r
        resultado1.textContent = 'x2 = '+r1
    }
    else{
        var r = -b / (2*a)
        var ima = (Math.sqrt(-d))/(2*a)
        var ima1 = (Math.sqrt(-d))/(2*a)
        resultado.textContent = 'x1 = '+r+' y '+ima+' i'
        resultado1.textContent = 'x2 = '+r+' y '+ima1+' i'
    }
}