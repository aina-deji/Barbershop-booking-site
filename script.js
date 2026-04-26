document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Hide the form and show success message
    this.style.display = 'none';
    document.getElementById('successMsg').classList.remove('hidden');
    
    console.log("Booking logic triggered!");
});
