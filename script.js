const mensagensFotos = [
    {mensagem: "Viviane, você ilumina qualquer ambiente com seu sorriso! ❤️", foto: "imagens/foto1.jpg"},
    {mensagem: "Viviane, sua alegria é contagiante e faz tudo mais bonito! ❤️", foto: "imagens/foto2.jpg"},
    {mensagem: "Viviane, você é incrível e merece todo amor do mundo! ❤️", foto: "imagens/foto3.jpg"},
    {mensagem: "Viviane, cada dia com você é especial e inesquecível! ❤️", foto: "imagens/foto4.jpg"},
    {mensagem: "Viviane, você é maravilhosa, única e cheia de luz! ❤️", foto: "imagens/foto5.jpg"},
    {mensagem: "Viviane, sua energia positiva inspira todos ao seu redor! ❤️", foto: "imagens/foto6.jpg"},
    {mensagem: "Viviane, você é fantástica e cheia de talentos incríveis! ❤️", foto: "imagens/foto7.jpg"},
    {mensagem: "Viviane, nunca esqueça que você é incrível exatamente como é! ❤️", foto: "imagens/foto8.jpg"},
    {mensagem: "Viviane, seu coração é enorme e cheio de bondade! ❤️", foto: "imagens/foto9.jpg"},
    {mensagem: "Viviane, você é um presente para todos que te conhecem! ❤️", foto: "imagens/foto10.jpg"}
];

let indexAtual = 0;

const mensagemEl = document.getElementById("mensagem");
const foto = document.getElementById("foto");
const caixa = document.getElementById("caixa");
const fecharBtn = document.getElementById("fechar");

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.getElementsByClassName("close")[0];

// Abrir presente
function mostrarPresente() {
    const atual = mensagensFotos[indexAtual];
    caixa.style.transform = "scale(0)";
    setTimeout(() => {
        caixa.style.display = "none";
        mensagemEl.classList.remove("show");
        foto.classList.remove("show");

        setTimeout(() => {
            mensagemEl.innerText = atual.mensagem;
            mensagemEl.classList.add("show");

            foto.src = atual.foto;
            foto.classList.add("show");
        }, 200);
    }, 300);

    indexAtual = (indexAtual + 1) % mensagensFotos.length;
}

// Fechar presente
function fecharPresente() {
    mensagemEl.classList.remove("show");
    foto.classList.remove("show");

    setTimeout(() => {
        foto.src = "";
        caixa.style.display = "block";
        caixa.style.transform = "scale(1)";
        mensagemEl.innerText = "Clique no presente para abrir!";
    }, 500);
}

// Modal para ampliar imagem
foto.onclick = function() {
    if(foto.src) {
        modal.style.display = "block";
        modalImg.src = foto.src;
    }
}
closeModal.onclick = function() {
    modal.style.display = "none";
}

// Corações infinitos
function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.style.left = Math.random() * window.innerWidth + "px";
    coracao.style.fontSize = (10 + Math.random() * 20) + "px";
    coracao.innerText = "❤️";
    document.getElementById("coracoes").appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 6000);
}
setInterval(criarCoracao, 300);

// Troca automática de mensagens e fotos
setInterval(() => {
    if(caixa.style.display === "none"){
        mostrarPresente();
    }
}, 5000);

// Botões
caixa.onclick = mostrarPresente;
fecharBtn.onclick = fecharPresente;
