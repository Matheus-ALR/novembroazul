let imagens =[
    'assets/imgs/img1.jpg',
     'assets/imgs/novembro.jpg',
    'assets/imgs/img2.jpg',
   
]

function exibirImagem() {
    let imagemCarrosel = document.getElementById('img-carrosel')
    imagemCarrosel.src = imagens [indiceAtualListaImagem]
}

indiceAtualListaImagem = 0


setInterval(function() {
    exibirImagem()
    indiceAtualListaImagem++

    if(indiceAtualListaImagem > 2){
        indiceAtualListaImagem = 0
    }

},5000);



exibirImagem()
indiceAtualListaImagem++