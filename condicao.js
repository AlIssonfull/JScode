var agora= new Date() 
var hora=agora.getHours
console.log(`Sao exatamente ${hora} horas`)
if (hora<=12 && hora >=7){
    console.log('Bom dia')
}else if (hora<=18 && hora >=13 ) {
    console.log('Boa tarde')
}else if (hora > 18){
    console.log('Boa noite')
}else if (hora < 7 || hora >1){
    console.log('Boa madrugada')
}