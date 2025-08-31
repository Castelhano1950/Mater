document.addEventListener("DOMContentLoaded", () => {
    const cardGrid = document.getElementById("card-grid");
    const messageArea = document.getElementById("message-area");
    const selectedCardDisplay = document.getElementById("selected-card-display");
    const selectedCardImage = document.getElementById("selected-card-image");
    const selectedCardVideo = document.getElementById("selected-card-video");
    const selectedCardName = document.getElementById("selected-card-name");
    const selectedCardTitulo= document.getElementById("selected-card-titulo");
const selectedCardNumber = document.getElementById("selected-card-number");
    //const selectedCardTitulo = document.getElementById("selected-card-titulo");
    const selectedCardDescription = document.getElementById("selected-card-description");
    const newReadingBtn = document.getElementById("new-reading-btn");
    const backToCardsBtn = document.getElementById("back-to-cards-btn");

    const totalCards = 78; // Assuming 78 cartas no tarô de Thoth

    // Function to initialize the card grid
    function initializeCardGrid() {
        cardGrid.innerHTML = ''; // Clear existing cards

        selectedCardDisplay.style.display = 'none';
        messageArea.textContent = 'Clique em qualquer carta para revelar sua mensagem';

        for (let i = 0; i < totalCards; i++) {
            const cardBack = document.createElement('div');
            cardBack.classList.add('card-back');
            cardBack.addEventListener('click', drawCard);
            cardGrid.appendChild(cardBack);
        }
    }

    // Function to draw a random card
    function drawCard() {
        cardGrid.style.display = 'none';
document.getElementById("orientacao").style.display = "none";
        messageArea.textContent = 'Consultando os mistérios do universo...';

        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * tarotCards.length);
            const randomCard = tarotCards[randomIndex];

            if (randomCard.vtube && randomCard.vtube !== "") {
                // Criar constantes T_IN e T_OUT baseadas nos valores do cardsData.js
                const T_IN = parseInt(randomCard.t_in) || 0;
                const T_OUT = parseInt(randomCard.t_out) || 0;
                
                const videoId = randomCard.vtube.split('v=')[1];
                let embedUrl = `https://www.youtube.com/embed/${videoId}`;
                
                // Adicionar parâmetros de tempo se necessário
                const urlParams = [];
                if (T_IN > 0) {
                    urlParams.push(`start=${T_IN}`);
                }
                if (T_OUT > 0) {
                    urlParams.push(`end=${T_OUT}`);
                }
                
                if (urlParams.length > 0) {
                    embedUrl += `?${urlParams.join('&')}`;
                }
                
                selectedCardVideo.innerHTML = `<iframe width="560" height="315" src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
                selectedCardVideo.style.display = 'block';
                selectedCardImage.style.display = 'none';
            } else {
                selectedCardImage.src = `assets/${randomCard.image}`;
                selectedCardImage.alt = randomCard.name;
                selectedCardImage.style.display = 'block';
                selectedCardVideo.style.display = 'none';
            }
	selectedCardNumber.textContent = randomCard.number;
            selectedCardName.textContent = randomCard.name;
            selectedCardTitulo.textContent = randomCard.titulo;
            selectedCardDescription.textContent = randomCard.description;
            
            messageArea.textContent = '';
            selectedCardDisplay.style.display = 'block';
        }, 1500);
    }

    // Function to reset the reading
    function resetReading() {
        selectedCardDisplay.style.display = 'none';
        selectedCardVideo.innerHTML = ''; // Clear video content
        selectedCardVideo.style.display = 'none';
        selectedCardImage.style.display = 'block'; // Ensure image is visible on reset
        cardGrid.style.display = 'grid';
        messageArea.textContent = 'Clique em qualquer carta para revelar sua mensagem';
        initializeCardGrid();
    }

    // Event Listeners for buttons
    newReadingBtn.addEventListener('click', drawCard);
    backToCardsBtn.addEventListener('click', resetReading);

    // Initial setup
    initializeCardGrid();
});

