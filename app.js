const $ = s => document.querySelector(s);
$('#date').textContent = ' - ' + new Intl.DateTimeFormat('pt-BR').format(new Date());
const benefits = [['🍳','150 cafés da manhã na air fryer'],['⏱️','Até 15 minutos na air fryer por receita'],['📸','Foto de cada passo'],['🌡️','Tempo e temperatura certos pra air fryer'],['🛒','Ingrediente de mercado comum'],['💪','Calorias e proteína de cada porção'],['👧','Café que criança come sem reclamar'],['📩','PDF no seu e-mail na hora']];
$('#benefits').innerHTML = benefits.map(([icon,title])=>`<div class="benefit"><span>${icon}</span>${title}</div>`).join('');
const recipes = [['Pão de Iogurte de 4 Ingredientes','12 a 15'],['Omelete Suflê de Queijo','10 a 12'],['Muffin de Amendoim com Banana','13 a 15'],['Croque Monsieur','8 a 10'],['Bolo de Caneca de Cenoura','11 a 14'],['Tapioca de Ovo e Queijo','10 a 12'],['Mini Pizza de Massa Folhada','8 a 10'],['Granola de Castanha e Mel','15 a 18']];
$('#track').innerHTML = recipes.map(([name,time],i)=>`<article class="recipe"><img src="img/pg-0${i+1}.webp" alt="${name}"><b>${name}</b><small>${time} min na air fryer</small></article>`).join('');
const categories = ['Pães Rápidos','Ovos de Forminha','Muffins Doces','Bolos de Caneca','Tapioca, Crepioca e Panqueca','Sanduíches Quentes','Torradas e Pão de Ontem','Frutas Assadas e Granolas','Salgadinhos do Café','Café com Mais Proteína'];
$('#categories').innerHTML = categories.map(c=>`<li>${c}</li>`).join('');
const bonuses = [
['Semana de Café Pronta','4 semanas de café da manhã decididas + lista de compras.',37,'Inclui quatro semanas de sugestões de café da manhã e listas de compras para organizar a rotina.'],
['20 Cafés pra Congelar no Domingo','Prepare uma vez, finalize na air fryer a semana toda.',37,'Receitas para preparar com antecedência, congelar e finalizar na air fryer durante a semana.'],
['30 Vitaminas, Sucos e Cafés Gelados','Pra acompanhar o café, prontos no liquidificador.',27,'Uma coleção de bebidas para acompanhar os cafés da manhã, com sugestões de preparo.'],
['Guia do Café em 5 Minutos','O método da véspera pra manhã não virar correria.',27,'Um guia de organização da véspera para deixar o café da manhã pronto em poucos minutos.'],
['20 Lanches da Tarde','Pra quando as crianças chegam com fome.',37,'Vinte ideias de lanches da tarde para variar os preparos da família.']
];
$('#bonuses').innerHTML = bonuses.map(([name,desc,value,detail],i)=>`<article class="bonus"><div class="bonus-top"><img src="img/bonus-${i+1}.webp" alt="Bônus ${i+1}"><div><span class="badge">BÔNUS ${i+1}</span><h3>${name}</h3><p>${desc}</p><div class="free">Valor: <del>R$ ${value},00</del> ✓ GRÁTIS</div></div></div><button class="expand" aria-expanded="false" aria-controls="bonus-${i}">Ver o que tem dentro ▾</button><div class="bonus-detail" id="bonus-${i}" hidden>${detail}</div></article>`).join('');
document.querySelectorAll('.expand').forEach(b=>b.addEventListener('click',()=>{const panel=document.getElementById(b.getAttribute('aria-controls')); const open=b.getAttribute('aria-expanded')==='true'; b.setAttribute('aria-expanded',String(!open)); panel.hidden=open; b.textContent=open?'Ver o que tem dentro ▾':'Fechar ▴';}));
const plans=[{name:'150 Cafés · Completo',cover:150,price:37,old:197,featured:true,items:['150 Cafés da Manhã Fáceis na Air Fryer','70 cafés a mais que o Plano Básico','Foto de cada passo em todas as receitas','Acesso vitalício + atualizações gratuitas','Entrega imediata no e-mail']},{name:'Plano Básico',cover:80,price:16,old:97,featured:false,items:['80 Cafés da Manhã Fáceis na Air Fryer','Foto de cada passo','Acesso vitalício + atualizações gratuitas','Entrega imediata no e-mail']}];
$('#plan-list').innerHTML=plans.map((p,i)=>`<article class="plan ${p.featured?'featured':''}"><div class="ribbon">${p.featured?'⭐ MAIS COMPLETO · SUPER OFERTA':'OFERTA BÁSICA'}</div><img class="cover" src="img/capa-${p.cover}.webp" alt="Plano ${p.name}"><h3>${p.name}</h3><ul>${p.items.map(t=>`<li>✓ &nbsp;${t}</li>`).join('')}${bonuses.map(([t])=>`<li class="${p.featured?'':'off'}">${p.featured?'🎁':'✕'} &nbsp;${t}</li>`).join('')}</ul><div class="old">De <del>R$ ${p.old},00</del> · PAGAMENTO ÚNICO</div><div class="price"><small>R$</small> ${p.price},00</div><button class="cta ${p.featured?'':'outline'}" data-plan="${i}">COMPRAR AGORA</button><div class="trust">✓ Compra segura &nbsp; ✓ Acesso imediato</div></article>`).join('');
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{const p=plans[Number(b.dataset.plan)]; $('#checkout-text').textContent=p.name+' — R$ '+p.price+',00'; $('#checkout').showModal();}));
const faq=[
['Vou precisar acordar mais cedo?','As receitas foram pensadas para uma rotina corrida. Enquanto a air fryer prepara o café, você pode cuidar das outras tarefas da manhã.'],
['Serve pra criança?','Há opções doces e salgadas para a família. Adapte os ingredientes às necessidades e restrições alimentares de cada criança.'],
['Os ingredientes são caros?','A proposta usa ingredientes comuns de mercado, como ovos, pão, queijo, frutas e farinha.'],
['Minha air fryer é pequena. Funciona?','Você pode preparar porções menores e ajustar a quantidade à capacidade da sua air fryer.'],
['Preciso de air fryer?','As receitas foram desenvolvidas para preparo na air fryer, com indicação de tempo e temperatura.'],
['Como recebo o material?','O material é digital e a entrega prevista é em PDF pelo e-mail informado na compra.'],
['Como funciona a garantia?','A oferta informa garantia de 7 dias, com devolução integral do valor dentro desse prazo.']
];
$('#faq-list').innerHTML=faq.map(([q,a])=>`<details><summary>❓ ${q}</summary><p>${a}</p></details>`).join('');
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.target===$('.hero')) heroVisible=e.isIntersecting; else plansVisible=e.isIntersecting;} $('.sticky').classList.toggle('visible',!heroVisible&&!plansVisible);},{threshold:0.05});
let heroVisible=true,plansVisible=false;
observer.observe($('.hero')); observer.observe($('#planos'));
