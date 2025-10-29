const menu = document.getElementById('itensMenu');

function abrirMenu(){
    if(menu.style.display === 'block'){
        menu.style.display = 'none';
    } else{
        menu.style.display = 'block';
    }
}

function mudarTamanho(){
    if(window.innerWidth >= 768){
        menu.style.display = 'block';
    } else{
        menu.style.display = 'none';
    }
}

const modeIcon = document.getElementById('modeIcone');

modeIcon.addEventListener('click', () => {
    const html = document.documentElement
    if(modeIcon.classList.contains('fa-moon')){
        modeIcon.classList.remove('fa-moon');
        modeIcon.classList.add('fa-sun');
        html.classList.add('dark');
    }else{
        modeIcon.classList.remove('fa-sun');
        modeIcon.classList.add('fa-moon');
        html.classList.remove('dark');
    }
}) 

