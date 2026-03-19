const uploadInput = document.getElementById('upload');
const downloadBtn = document.getElementById('download-button');
const removeBtn = document.getElementById('remove-bg');
const status = document.getElementById('status');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let selectedFile;

// 1. Photo Upload hote hi Canvas par dikhana (Preview)
uploadInput.addEventListener('change', (e) => {
    selectedFile = e.target.files[0];
    if (selectedFile) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
                
                status.innerText = "Photo upload ho gayi!";
                removeBtn.disabled = false;
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(selectedFile);
    }
});

// 2. API Call karke Background Hatana
removeBtn.addEventListener('click', async () => {
    status.innerText = "Processing... Thoda sabr rakhein ✨";
    
    const formData = new FormData();
    formData.append('image_file', selectedFile);
    formData.append('size', 'auto');

    try {
        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
            method: 'POST',
            headers: { 'X-Api-Key': 'BkMFVK9t4L9of5T1j9rSPg59' }, // Apni Key yahan dalein
            body: formData
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const imgResult = new Image();
            imgResult.onload = () => {
                canvas.width = imgResult.width;
                canvas.height = imgResult.height;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(imgResult, 0, 0);
                status.innerText = "Done! Ab download kar sakte ho.";
                downloadBtn.disabled = false;
            };
            imgResult.src = url;
        } else {
            status.innerText = "API Error! Key check karein.";
        }
    } catch (err) {
        status.innerText = "Connection Fail ho gaya!";
    }
});

// 3. Final Image Download
downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "no-bg.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});