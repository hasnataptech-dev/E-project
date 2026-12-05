const cardsContainer=
document.getElementById('cards');
const cards=[
    {
     title: '1903',
     desc: 'Nobel Prize in Physics',
     cont:   'Marie Curie was awarded the Nobel Prize in Physics alongside Pierre Curie and Henri Becquerel for their groundbreaking investigations into radiation phenomena. This achievement made her the first woman to receive a Nobel Prize.'
    },
    {
     title: '1903',
     desc: 'Davy Medal',
     cont: 'Marie and Pierre Curie received the prestigious Davy Medal from the Royal Society in recognition of their remarkable discoveries and pioneering research into radioactive substances.'
    },
    {
     title: '1911',
     desc: 'Nobel Prize in Chemistry',
     cont: 'Marie Curie received her second Nobel Prize for her outstanding work in chemistry, particularly the discovery of radium and polonium, the isolation of radium, and the study of its chemical properties.'
    },
    {
     title: '1921',
     desc: 'American recognition',
     cont: 'During her visit to the United States, Marie Curie was warmly welcomed and honored for her scientific achievements. She was presented with a gram of radium, funded by American women, to support her continued research.'
    }
    
]


cards.forEach((card)=>{
    let child = `<div class="card">
    <div class="content">
    <h6>${card.title}</h6>
    <p>${card.desc}</p>
    <p>${card.cont}</p>
    </div>
    </div>`;
    cardsContainer.innerHTML+= child;
})


