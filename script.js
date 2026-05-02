
// 1. SELECT ELEMENTS: We grab the form and buttons from the HTML to control them
const form = document.getElementById("bookingForm");
const successMsg = document.getElementById("successMsg");
const submitBtn = document.getElementById("submitBtn");

// 2. LISTEN FOR SUBMIT: This triggers when the user clicks "Confirm Booking"
form.addEventListener("submit", async function (event) {
    
    // 3. PREVENT REFRESH: Stops the page from reloading so we don't lose our place
    event.preventDefault(); 
    
    // 4. UI FEEDBACK: Change button text and disable it so the user doesn't click twice
    submitBtn.innerText = "Processing...";
    submitBtn.disabled = true;

    // 5. COLLECT DATA: We gather everything the user typed into the form
    const formData = new FormData(event.target);
    const dataObj = Object.fromEntries(formData.entries());

    /**
     * SECTION A: NETLIFY SUBMISSION
     * We send the data to Netlify's servers for your professional dashboard/email.
     */
    fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        // Netlify requires the form-name to be sent in the body
        body: new URLSearchParams(formData).toString(),
    })
    .then(response => {
        if (response.ok) {
            /**
             * SECTION B: WHATSAPP REDIRECT
             * After Netlify gets the data, we prepare the WhatsApp message.
             */
            
            // Set the Barber's phone number (Include country code, no '+')
            const phoneNumber = "2349016183584"; // REPLACE WITH REAL NUMBER
            
            // Create a clean message for the Barber
            const message = `*NEW BOOKING ALERT* 💈\n\n` +
                            `*Name:* ${dataObj.Full_Name}\n` +
                            `*Service:* ${dataObj.Service}\n` +
                            `*Date:* ${dataObj.Date}\n\n` +
                            `Please confirm if this time is available!`;

            // Encode the message to be URL-friendly
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

            // Hide the form and show the success message in the UI
            form.style.display = "none";
            successMsg.classList.remove("hidden");

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

        } else {
            // Error handling if Netlify fails
            throw new Error("Netlify Submission Failed");
        }
    })
  .catch(error => {
        // If there's a network error or Netlify is down
        console.error(error);
        alert("Submission Error. Please check your connection.");
        submitBtn.innerText = "Confirm Booking";
        submitBtn.disabled = false;
    });
}); 

