let imagemAtual = 1;

function trocarImagem () {
    const imgElement = document.getElementById("minhaImagem")

if (imagemAtual === 1) {
    imgElement.src = "bigtrail02.jpg";
    imagemAtual = 2;
}

else {
    imgElement.src = "bigtrail01.avif";
    imagemAtual = 1;
    }
}