document.addEventListener("DOMContentLoaded", function() {
    let fileCount = 1;  // Start with the first file input already present

    // Function to add a new file upload section
    window.addFile = function() {
        fileCount++;

        // Create new file input section
        const newUploadItem = document.createElement('div');
        newUploadItem.classList.add('upload-item');
        newUploadItem.id = `file-upload-${fileCount}`;
        
        newUploadItem.innerHTML = `
            <input type="file" class="file-input" name="documents[]" id="file${fileCount}" accept=".pdf,image/*" onchange="displayFileName(${fileCount})" required>
            <div class="upload-buttons">
                <span class="plus-icon" onclick="addFile()">+</span>
                <button type="button" class="upload-btn" onclick="document.getElementById('file${fileCount}').click()" style="font-size: 15px;">Upload</button>
            </div>
            <div id="file-name-${fileCount}" class="file-name"></div>
        `;

        // Append new section to the file-upload-section div
        const uploadSection = document.getElementById('file-upload-section');
        uploadSection.appendChild(newUploadItem);
    };

    // Function to display the file name after selection
    window.displayFileName = function(fileIndex) {
        const fileInput = document.getElementById(`file${fileIndex}`);
        const fileNameDiv = document.getElementById(`file-name-${fileIndex}`);

        if (fileInput.files.length > 0) {
            const fileName = fileInput.files[0].name;
            fileNameDiv.textContent = `Selected: ${fileName}`;
        } else {
            fileNameDiv.textContent = '';
        }
    };

    // Form validation function to ensure at least one file is uploaded
    window.validateForm = function() {
        const fileInputs = document.querySelectorAll('input[type="file"]');
        let isFileUploaded = false;

        fileInputs.forEach(input => {
            if (input.files.length > 0) {
                isFileUploaded = true;
            }
        });

        if (!isFileUploaded) {
            // Display message if no document is uploaded
            alert("Please upload at least one document first.");
            return false;
        }

        // Show success message using alert
        showSuccessAlert();
        return false; // Prevent form submission for demonstration
    };

    // Function to display a success alert
    function showSuccessAlert() {
        alert("Your document has been submitted successfully. We will notify you soon.");
        
        // After the alert, redirect to index.html
        window.location.href = 'index.html';  // Adjust this URL if necessary to point to your home page
    }
});
