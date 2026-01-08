document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const resultsSection = document.getElementById('resultsSection');
    const loading = document.getElementById('loading');
    const originalImage = document.getElementById('originalImage');
    const colorizedImage = document.getElementById('colorizedImage');
    const downloadBtn = document.getElementById('downloadBtn');

    // Handle click on drop zone
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    // Handle file selection
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFile(e.target.files[0]);
        }
    });

    // Handle drag and drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // Handle file processing
    async function handleFile(file) {
        if (!file.type.match('image.*')) {
            alert('Please upload an image file');
            return;
        }

        // Show original image
        const reader = new FileReader();
        reader.onload = (e) => {
            originalImage.src = e.target.result;
        };
        reader.readAsDataURL(file);

        // Show loading state
        loading.style.display = 'block';
        resultsSection.style.display = 'none';

        try {
            // Create FormData and append the file
            const formData = new FormData();
            formData.append('image', file);

            // Send to backend
            const response = await fetch('/colorize', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Colorization failed');
            }

            // Get the colorized image
            const blob = await response.blob();
            const colorizedUrl = URL.createObjectURL(blob);
            colorizedImage.src = colorizedUrl;

            // Set up download button
            downloadBtn.onclick = () => {
                const a = document.createElement('a');
                a.href = colorizedUrl;
                a.download = 'colorized_' + file.name;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            };

            // Show results
            loading.style.display = 'none';
            resultsSection.style.display = 'block';
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while colorizing the image. Please try again.');
            loading.style.display = 'none';
        }
    }
}); 