function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    var fsex = document.getElementsByName('radsex')

    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique seus dados e tente novamente')
    } else {
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if (fsex[0].checked) {
            genero = 'Homem'
            if (idade >= 0 && idade <= 11) {
                img.setAttribute('src', 'bebeM.jpg')
            } else if (idade >= 12 && idade <= 20) {
                img.setAttribute('src', 'jovemM.jpg')
            } else if (idade >= 21 && idade <= 60) {
                img.setAttribute('src', 'homem.jpg')
            } else {
                img.setAttribute('src', 'idoso.jpg')
            }
        } else if (fsex[1].checked) {
            genero = 'Mulher'
            if (idade >= 0 && idade <= 11) {
                img.setAttribute('src', 'bebeF.jpg')
            } else if (idade >= 12 && idade <= 20) {
                img.setAttribute('src', 'jovemF.jpg')
            } else if (idade >= 21 && idade <= 60) {
                img.setAttribute('src', 'mulher.jpg')
            } else {
                img.setAttribute('src', 'idosa.jpg')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}