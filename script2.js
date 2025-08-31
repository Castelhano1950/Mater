document.addEventListener("DOMContentLoaded", () => {
    const cardSelect = document.getElementById("card-select");
    const selectCardBtn = document.getElementById("select-card-btn");
    const selectedCardDisplay = document.getElementById("selected-card-display");
    const selectedCardImage = document.getElementById("selected-card-image");
    const selectedCardVideo = document.getElementById("selected-card-video");
    const selectedCardName = document.getElementById("selected-card-name");
    const selectedCardDescription = document.getElementById("selected-card-description");
    const newSelectionBtn = document.getElementById("new-selection-btn");

    // Populate the dropdown with card names
    function populateCardSelect() {
        tarotCards.forEach(card => {
            const option = document.createElement("option");
            option.value = card.id;
            option.textContent = card.name;
            cardSelect.appendChild(option);
        });
    }

    // Function to display the selected card
    function displaySelectedCard() {
        const selectedId = parseInt(cardSelect.value);
        const selected = tarotCards.find(card => card.id === selectedId);

        if (selected) {
            if (selected.vtube && selected.vtube !== "") {
                // Criar constantes T_IN e T_OUT baseadas nos valores do cardsData.js
                const T_IN = parseInt(selected.t_in) || 0;
                const T_OUT = parseInt(selected.t_out) || 0;
                
                const videoId = selected.vtube.split('v=')[1];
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
                selectedCardImage.src = `assets/${selected.image}`;
                selectedCardImage.alt = selected.name;
                selectedCardImage.style.display = 'block';
                selectedCardVideo.style.display = 'none';
            }
            
            selectedCardName.textContent = selected.name;
            selectedCardDescription.textContent = selected.description;

            selectedCardDisplay.style.display = "block";
            document.querySelector(".card-selection").style.display = "none";
        } else {
            alert("Por favor, selecione uma carta válida.");
        }
    }

    // Function to reset the selection
    function resetSelection() {
        selectedCardDisplay.style.display = "none";
        selectedCardVideo.innerHTML = ''; // Clear video content
        selectedCardVideo.style.display = 'none';
        selectedCardImage.style.display = 'block'; // Ensure image is visible on reset
        document.querySelector(".card-selection").style.display = "block";
        cardSelect.value = ""; // Reset dropdown
    }

    // Event Listeners
    selectCardBtn.addEventListener("click", displaySelectedCard);
    newSelectionBtn.addEventListener("click", resetSelection);

    // Initial setup
    populateCardSelect();
});

