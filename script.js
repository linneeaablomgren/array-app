// ===== DATA =====
// Arrayen är appens enda datakälla. Gränssnittet ritas alltid utifrån den.
let items = ["Köp mjölk", "Städa", "Träna"];

// Index för posten som redigeras just nu. null betyder att vi inte redigerar något.
let editingIndex = null;

// ===== HÄMTA HTML-ELEMENT =====
// Vi hämtar elementen en gång i början så att vi kan använda dem i funktionerna.
const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const message = document.getElementById("message");
const itemCount = document.getElementById("item-count");
const formTitle = document.getElementById("form-title");
const submitButton = document.getElementById("submit-button");
const clearButton = document.getElementById("clear-button");

// ===== RENDERING =====
// Bygger om hela listan i HTML utifrån innehållet i arrayen.
function renderItems() {
  // Töm listan först, annars skulle posterna dubbleras vid varje rendering.
  itemList.innerHTML = "";

  // Visa hur många poster arrayen innehåller just nu.
  itemCount.textContent = items.length;

  // Om arrayen är tom visar vi ett meddelande och avslutar funktionen.
  if (items.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty";
    emptyItem.textContent = "Arrayen är tom. Lägg till din första post!";
    itemList.appendChild(emptyItem);
    return;
  }

  // Gå igenom arrayen och skapa ett <li> för varje post.
  // index behövs för att veta vilken post knapparna gäller.
  items.forEach((item, index) => {
    const li = document.createElement("li");

    // textContent används (inte innerHTML) så att användarens text visas som ren text.
    const text = document.createElement("span");
    text.textContent = item;

    // Behållare för knapparna.
    const actions = document.createElement("div");
    actions.className = "actions";

    const editButton = document.createElement("button");
    editButton.className = "edit";
    editButton.textContent = "Editera";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Ta bort";

    // Varje knapp får en egen lyssnare som minns just den postens index.
    editButton.addEventListener("click", () => startEdit(index));
    deleteButton.addEventListener("click", () => deleteItem(index));

    // Sätt ihop elementen och lägg in dem i listan.
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    li.appendChild(text);
    li.appendChild(actions);
    itemList.appendChild(li);
  });
}

// ===== FUNKTIONER FÖR ARRAYEN =====

// Lägger till en ny post sist i arrayen och ritar om listan.
function addItem(value) {
  items.push(value);
  renderItems();
}

// Ersätter texten på en befintlig position, avslutar redigeringen och ritar om.
function updateItem(index, value) {
  items[index] = value;
  cancelEdit();
  renderItems();
}

// Tar bort en post och ser till att editingIndex fortfarande pekar rätt.
function deleteItem(index) {
  // Ta bort 1 element på positionen index.
  items.splice(index, 1);

  if (editingIndex !== null) {
    if (index === editingIndex) {
      // Posten som redigerades är borta, så redigeringen avbryts.
      cancelEdit();
    } else if (index < editingIndex) {
      // En post före den redigerade togs bort. Alla efterföljande poster
      // flyttas ett steg åt vänster, så vi justerar indexet med 1.
      editingIndex--;
    }
    // Om index > editingIndex ligger den redigerade posten kvar på samma plats.
  }

  renderItems();
}

// Går in i redigeringsläge för posten på position index.
function startEdit(index) {
  // Kom ihåg vilken post som redigeras.
  editingIndex = index;

  // Lägg den gamla texten i inputfältet och sätt markören där.
  itemInput.value = items[index];
  itemInput.focus();

  // Ändra gränssnittet så att det syns att vi redigerar.
  formTitle.textContent = "Editera post";
  submitButton.textContent = "Spara";
  message.textContent = "Du redigerar en post.";
}

// Lämnar redigeringsläget och återställer formuläret.
function cancelEdit() {
  editingIndex = null;
  itemInput.value = "";
  formTitle.textContent = "Lägg till post";
  submitButton.textContent = "Lägg till";
  message.textContent = "";
}

// ===== EVENTLYSSNARE =====

// Körs när formuläret skickas, både vid klick på knappen och när man trycker Enter.
itemForm.addEventListener("submit", (event) => {
  // Hindra webbläsaren från att ladda om sidan.
  event.preventDefault();

  // trim() tar bort mellanslag i början och slutet av texten.
  const value = itemInput.value.trim();

  // Tomma poster tillåts inte. Visa ett meddelande och avbryt.
  if (value === "") {
    message.textContent = "Du måste skriva in en post.";
    return;
  }

  if (editingIndex === null) {
    // Inget redigeras, så detta är en ny post.
    addItem(value);
    // Töm inputfältet så att man kan skriva nästa post direkt.
    itemInput.value = "";
    message.textContent = "Posten har lagts till.";
  } else {
    // Vi redigerar, så uppdatera posten på det sparade indexet.
    updateItem(editingIndex, value);
    message.textContent = "Posten har uppdaterats.";
  }
});

// Körs när man klickar på "Rensa alla".
clearButton.addEventListener("click", () => {
  if (items.length === 0) {
    message.textContent = "Arrayen är redan tom.";
    return;
  }

  // Töm arrayen, avbryt eventuell redigering och rita om listan.
  items = [];
  cancelEdit();
  renderItems();
  message.textContent = "Alla poster har tagits bort.";
});

// ===== START =====
// Rita listan första gången när sidan laddas.
renderItems();