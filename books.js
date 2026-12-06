const cards = [
    {
        image: './images/radioactivebook.png',
        title: 'Radioactivity',
        desc: 'A collection of lectures explaining the nature of radioactive substances.',
        btn: 'Explore More',
        details: 'Radioactivity explores the fascinating phenomenon of radioactive decay and the properties of radioactive elements. It explains how certain substances naturally emit radiation and how these discoveries changed the understanding of atomic science. The book introduces readers to the fundamental principles of radioactivity and its scientific importance.'
    },
    {
        image: './images/madamebook.png',
        title: 'Treatise on Radioactivity',
        desc: 'Marie Curie\'s most famous scientific publication written after years of research.',
        btn: 'Explore More',
        details: 'Treatise on Radioactivity is a major scientific work by Marie Curie, published in 1910. It presents detailed explanations of radioactive substances, their properties, and the scientific methods used to study them. The work reflects years of research conducted by Marie Curie and provides valuable insight into the development of modern nuclear physics.'
    },
    {
        image: './images/lifebook.png',
        title: 'Pierre Curie',
        desc: 'A biography honouring Pierre Curie\'s life and scientific achievements.',
        btn: 'Explore More',
        details: 'Pierre Curie is a biographical work written by Marie Curie in memory of her husband and research partner. It describes his early life, education, scientific journey, and remarkable contributions to physics. The book also highlights his dedication to scientific discovery and the important partnership he shared with Marie Curie.'
    },
    {
        image: './images/book2.png',
        title: 'Research Notes',
        desc: 'Laboratory notes recording important discoveries and experiments.',
        btn: 'Explore More',
        details: 'Research Notes represents the scientific observations, experiments, and discoveries associated with Marie Curie\'s laboratory work. These notes reflect her careful approach to research, her investigation of radioactive materials, and her dedication to understanding the properties of radium and polonium. They offer a glimpse into the hard work and patience behind her groundbreaking discoveries.'
    }];
const cardsContainer = document.getElementById('cardsContainer');

if (cardsContainer) {

    cards.forEach((card, index) => {

        let child = `
            <div class="book">
                <img src="${card.image}" alt="${card.title}">
                <h3>${card.title}</h3>
                <p>${card.desc}</p>
                <a href="booksdetail.html?id=${index}">${card.btn}</a>
            </div>
        `;

        cardsContainer.innerHTML += child;
    });

}

const bookDetail = document.getElementById('bookDetail');
if (bookDetail) {
    const params = new URLSearchParams(window.location.search);
    const index = params.get('id');
    const selectedBook = cards[index];
    if (selectedBook) {
        let child = `
            <div class="book">
                <img src="${selectedBook.image}" alt="${selectedBook.title}">
                <h1>${selectedBook.title}</h1>
                <p>${selectedBook.details}</p>
                <a href="books.html">Back to Books</a>
            </div>`;
        bookDetail.innerHTML = child;
    }}
