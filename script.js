// ==========================================
// CONFIGURATION: REPLACE WITH YOUR WHATSAPP NUMBER
// ==========================================
const OWNER_WHATSAPP_NUMBER = "919876543210"; // Format: CountryCode + Number (No '+' or spaces)

// Character Data Map (Swap placeholder URLs with your actual edited character artwork URLs)
const characterImages = {
    "Lelouch Lamperouge (Code Geass)": "https://placehold.co/400x400/2b0938/ff2e63?text=Lelouch+Lamperouge",
    "Monkey D. Luffy (One Piece)": "https://placehold.co/400x400/380909/ffd700?text=Monkey+D.+Luffy",
    "Levi Ackerman (Attack on Titan)": "https://placehold.co/400x400/13261d/08d9d6?text=Levi+Ackerman",
    "L Lawliet (Death Note)": "https://placehold.co/400x400/111111/ffffff?text=L+Lawliet",
    "Roronoa Zoro (One Piece)": "https://placehold.co/400x400/0b2e13/25d366?text=Roronoa+Zoro",
    "Killua Zoldyck (Hunter x Hunter)": "https://placehold.co/400x400/141e38/08d9d6?text=Killua+Zoldyck",
    "Rintarou Okabe (Steins;Gate)": "https://placehold.co/400x400/26221b/f5b041?text=Rintarou+Okabe",
    "Light Yagami (Death Note)": "https://placehold.co/400x400/2e0d0d/ff2e63?text=Light+Yagami",
    "Edward Elric (Fullmetal Alchemist)": "https://placehold.co/400x400/3b1111/f1c40f?text=Edward+Elric",
    "Naruto Uzumaki (Naruto)": "https://placehold.co/400x400/3d2005/ff8c00?text=Naruto+Uzumaki",
    "Guts (Berserk)": "https://placehold.co/400x400/121212/e74c3c?text=Guts+(Berserk)",
    "Gintoki Sakata (Gintama)": "https://placehold.co/400x400/1c2833/85c1e9?text=Gintoki+Sakata",
    "Eren Yeager (Attack on Titan)": "https://placehold.co/400x400/1f261e/a3e4d7?text=Eren+Yeager",
    "Kurisu Makise (Steins;Gate)": "https://placehold.co/400x400/331118/ff7675?text=Kurisu+Makise",
    "Itachi Uchiha (Naruto)": "https://placehold.co/400x400/290808/ff2e63?text=Itachi+Uchiha",
    "Satoru Gojo (Jujutsu Kaisen)": "https://placehold.co/400x400/0d1b3e/00d2ff?text=Satoru+Gojo",
    "Mikasa Ackerman (Attack on Titan)": "https://placehold.co/400x400/2b1418/ff4d4d?text=Mikasa+Ackerman",
    "Spike Spiegel (Cowboy Bebop)": "https://placehold.co/400x400/101d2c/5dade2?text=Spike+Spiegel",
    "Rem (Re:Zero)": "https://placehold.co/400x400/122338/74b9ff?text=Rem+(Re:Zero)",
    "Saitama (One-Punch Man)": "https://placehold.co/400x400/3d3205/ffeaa7?text=Saitama",
    "Sung Jin-woo (Solo Leveling)": "https://placehold.co/400x400/170d36/a29bfe?text=Sung+Jin-woo"
};

// DOM Elements
const characterSelect = document.getElementById("characterSelect");
const packageSelect = document.getElementById("packageSelect");
const customNameInput = document.getElementById("customName");
const paymentMethodSelect = document.getElementById("paymentMethod");

const previewImage = document.getElementById("previewImage");
const previewCaption = document.getElementById("previewCaption");
const liveNameOverlay = document.getElementById("liveNameOverlay");

const characterModal = document.getElementById("characterModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalSeries = document.getElementById("modalSeries");
const closeModalBtn = document.getElementById("closeModalBtn");
const confirmCharacterBtn = document.getElementById("confirmCharacterBtn");

const orderForm = document.getElementById("orderForm");
const tokenBox = document.getElementById("tokenBox");
const tokenNumberDisplay = document.getElementById("tokenNumberDisplay");
const tokenSummary = document.getElementById("tokenSummary");
const whatsappSubmitBtn = document.getElementById("whatsappSubmitBtn");

let generatedWhatsAppMessage = "";

// 1. Handle Character Dropdown Selection -> Update Image & Show Pop-up Modal
characterSelect.addEventListener("change", function () {
    const selectedValue = this.value;
    if (!selectedValue) return;

    const imgUrl = characterImages[selectedValue] || "https://placehold.co/400x400/1a1a2e/ff2e63?text=Anime+Character";

    // Update Main Preview Card
    previewImage.src = imgUrl;
    previewCaption.textContent = `Selected: ${selectedValue}`;

    // Parse Name and Series for Modal
    const parts = selectedValue.split("(");
    const charName = parts[0].trim();
    const seriesName = parts[1] ? parts[1].replace(")", "").trim() : "Anime Series";

    // Populate & Open Pop-Up Modal
    modalImage.src = imgUrl;
    modalTitle.textContent = charName;
    modalSeries.textContent = `Series: ${seriesName}`;
    characterModal.classList.remove("hidden");
});

// Close Modal Actions
closeModalBtn.addEventListener("click", () => characterModal.classList.add("hidden"));
confirmCharacterBtn.addEventListener("click", () => characterModal.classList.add("hidden"));
window.addEventListener("click", (e) => {
    if (e.target === characterModal) {
        characterModal.classList.add("hidden");
    }
});

// 2. Live Custom Name Preview on PFP
customNameInput.addEventListener("input", function () {
    const typedName = this.value.trim();
    liveNameOverlay.textContent = typedName ? typedName : "YOUR NAME";
});

// Helper function when user clicks "Select Plan" in Pricing section
function selectPackage(packageValue) {
    packageSelect.value = packageValue;
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// 3. Generate Order Token on Form Submit
orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const character = characterSelect.value;
    const selectedPackage = packageSelect.value;
    const customerName = customNameInput.value.trim();
    const paymentMethod = paymentMethodSelect.value;

    // Generate Unique Token Number (e.g., AS-4829)
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const tokenNumber = `AS-${randomNum}`;

    // Display Token Details on Page
    tokenNumberDisplay.textContent = `#${tokenNumber}`;
    tokenSummary.innerHTML = `
        <p><strong>Character:</strong> ${character}</p>
        <p><strong>Package:</strong> ${selectedPackage}</p>
        <p><strong>Print Name:</strong> ${customerName}</p>
        <p><strong>Payment Mode:</strong> ${paymentMethod}</p>
    `;

    tokenBox.classList.remove("hidden");
    tokenBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

    // Prepare Formatted WhatsApp Message
    generatedWhatsAppMessage = 
`*NEW ORDER - ANIME SELL*
-------------------------
*Token Number:* #${tokenNumber}
*Character:* ${character}
*Package:* ${selectedPackage}
*Name to Print:* ${customerName}
*Payment Option:* ${paymentMethod}
-------------------------
Please share payment details to confirm my order!`;
});

// 4. Submit Token to Owner's WhatsApp
whatsappSubmitBtn.addEventListener("click", function () {
    if (!generatedWhatsAppMessage) return;
    const encodedText = encodeURIComponent(generatedWhatsAppMessage);
    const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
});

// 5. Handle Suggestions Submission
document.getElementById("suggestionForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const suggestion = document.getElementById("suggestionText").value.trim();
    if (!suggestion) return;

    const statusMsg = document.getElementById("suggestionStatus");
    statusMsg.textContent = "Thank you! Your suggestion has been recorded.";
    this.reset();

    setTimeout(() => {
        statusMsg.textContent = "";
    }, 4000);
});