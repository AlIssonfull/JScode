function carregar(){
var msg=window.document.getElementById('msg')
var img=window.document.getElementById('imagem')
var data=new Date()
var hora=data.getHours()
msg.innerHTML=`Agora são ${hora} horas`
if (hora>=7 && hora <=12){
    img.src='manha.jpg'
    document.body.style.backgroundColor='#73A2D8'
} else if (hora>= 13 && hora <=18){
    img.src='tarde.jpg'
    document.body.style.backgroundColor='#FDB292'
} else if (hora >18 || hora <=6){
    img.src='noite.jpg'
    document.body.style.backgroundColor='#13364C'
}
    
}
