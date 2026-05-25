const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');

// Smooth click interaction
document.getElementById('browse-btn').addEventListener('click', () => fileInput.click());

// Drag interaction
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.background = 'rgba(99, 102, 241, 0.1)';
});

dropZone.addEventListener('dragleave', () => {
    dropZone.style.background = 'rgba(255, 255, 255, 0.03)';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    processFiles(files);
});

function processFiles(files) {
    // এখানে ফাইল প্রসেসিং লজিক এবং অ্যানিমেশন স্টার্ট হবে
    console.log("Files detected:", files);
    alert("Pro-Conversion Engine Ready!");
}