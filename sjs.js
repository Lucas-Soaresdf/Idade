function verificar(){
 let data = new Date()
 let ano = data.getFullYear()
 let fano = document.getElementById('txtano')
 let res = document.getElementById('res')
 if (fano.value.length == 0 || fano.value > ano) {
    window.alert('Verifique os dados e tente novamente')
} else {
    let fsex = document.getElementsByName('radsex')
    let idade = ano - Number(fano.value)
    let genero = ` `
    let img = document.createElement(`img`)
img.setAttribute(`id`, `foto`)
    if (fsex[0].checked){
        genero = `Homem`
        if(idade >=0 && idade <= 10) {
            //criança
            img.setAttribute('src', 'img/criancahomem.jpg')
        } else if (idade >= 10 && idade <= 21){
            //adolescente
            img.setAttribute('src', 'img/jovemhomem.jpg')
        } else if (idade < 50){
            //adulto
            img.setAttribute('src', 'img/adultohomem.jpg')
        } else {
            // idoso
            img.setAttribute('src', 'img/idosohomem.jpg')
        }

    } else if (fsex[1].checked) {
        genero = `Mulher`
          if(idade >=0 && idade <= 10) {
            //criança
            img.setAttribute('src', 'img/criancamulher.jpg')
        } else if (idade >= 10 && idade <= 21){
            //adolescente
             img.setAttribute('src', 'img/jovwmmulher.jpg')
        } else if (idade < 50){
            //adulto
             img.setAttribute('src', 'img/adultomulher.jpg')
        } else {
            // idoso
             img.setAttribute('src', 'img/idosomulher.jpg')
        }
    }
          res.style.textAlign = 'center'
          res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
          res.appendChild(img)
          

   
}

}