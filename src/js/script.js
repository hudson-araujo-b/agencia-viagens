document.addEventListener('DOMContentLoaded', function() {

  const nav = document.getElementById('nav');
  const btnMenu = document.getElementById('btn-menu-mobile');
  const menuMobile = document.getElementById('menu-mobile');
  const menuOverlay = document.getElementById('menu-overlay');
  const botaoFecharMenu = document.getElementById('fechar-menu-mobile');

  // Função que muda o fundo da barra de navegação quando rolamos a página
  function gerenciarScroll() {
    // Se a barra de rolagem desceu mais de 50 pixels, adiciona a classe 'scrolled' (fundo escuro), senão remove.
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Monitora o movimento de rolagem da página e executa a função acima
  window.addEventListener('scroll', gerenciarScroll);
  // Executa uma vez no início caso a página já seja carregada com rolagem
  gerenciarScroll();

  // Função que abre ou fecha o Menu Lateral no celular
  function controlarMenuMobile(abrir) {
    if (abrir) {
      menuMobile.classList.add('aberto');
      menuOverlay.classList.add('aberto');
      document.body.style.overflow = 'hidden'; // Impede o fundo de rolar enquanto o menu está aberto
    } else {
      menuMobile.classList.remove('aberto');
      menuOverlay.classList.remove('aberto');
      document.body.style.overflow = ''; // Devolve o scroll normal ao site
    }
  }

  // Abre o menu ao clicar no botão hambúrguer
  if (btnMenu) {
    btnMenu.addEventListener('click', function() {
      controlarMenuMobile(true);
    });
  }

  // Fecha o menu ao clicar no X
  if (botaoFecharMenu) {
    botaoFecharMenu.addEventListener('click', function() {
      controlarMenuMobile(false);
    });
  }



  // Fecha o menu ao clicar em qualquer link de navegação dentro dele
  if (menuMobile) {
    const linksDoMenu = menuMobile.querySelectorAll('a');
    linksDoMenu.forEach(function(link) {
      link.addEventListener('click', function() {
        controlarMenuMobile(false);
      });
    });
  }

  // Se o usuário aumentar a tela e ela for maior que 1024px (versão desktop), fecha o menu mobile automaticamente
  const monitorDeTela = window.matchMedia('(min-width: 1025px)');
  monitorDeTela.addEventListener('change', function(evento) {
    if (evento.matches) {
      controlarMenuMobile(false);
    }
  });

 
  const formContato = document.getElementById('form-contato');
  if (formContato) {
    formContato.addEventListener('submit', function(evento) {
      // Impede o formulário de recarregar a página
      evento.preventDefault();
      alert('Mensagem enviada com sucesso!');

      // Limpa todos os campos preenchidos do formulário
      formContato.reset();
    });
  }

});

