// ===== Insect Identifier Application (Kindwise Insect API) =====

class InsectIdentifier {
    constructor() {
        // DOM Elements - API Configuration
        this.apiKeyInput = document.getElementById('apiKeyInput');
        this.toggleApiKey = document.getElementById('toggleApiKey');
        this.saveApiBtn = document.getElementById('saveApiBtn');
        this.rememberKey = document.getElementById('rememberKey');
        this.apiStatus = document.getElementById('apiStatus');

        // DOM Elements - Upload
        this.fileInput = document.getElementById('fileInput');
        this.uploadArea = document.getElementById('uploadArea');
        this.browseBtn = document.getElementById('browseBtn');
        this.previewArea = document.getElementById('previewArea');
        this.previewImage = document.getElementById('previewImage');
        this.clearBtn = document.getElementById('clearBtn');
        this.identifyBtn = document.getElementById('identifyBtn');

        // DOM Elements - Results
        this.resultsSection = document.getElementById('resultsSection');
        this.loadingState = document.getElementById('loadingState');
        this.resultsContent = document.getElementById('resultsContent');
        this.errorState = document.getElementById('errorState');
        this.retryBtn = document.getElementById('retryBtn');

        // DOM Elements - Toast
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');

        // State
        this.currentFile = null;
        this.currentBase64 = null;
        this.apiKey = null;

        // Kindwise Insect API Configuration
        this.apiConfig = {
            url: 'https://insect.kindwise.com/api/v1/identification',
            name: 'Kindwise Insect ID API'
        };

        this.init();
    }

    init() {
        this.loadSavedApiKey();
        this.bindEvents();
        this.updateApiStatus();
    }

    bindEvents() {
        // API Key events
        this.toggleApiKey.addEventListener('click', () => this.toggleApiKeyVisibility());
        this.saveApiBtn.addEventListener('click', () => this.saveApiKey());
        this.apiKeyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveApiKey();
        });

        // File input change
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

        // Browse button click
        this.browseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.fileInput.click();
        });

        // Upload area click
        this.uploadArea.addEventListener('click', () => {
            if (!this.uploadArea.classList.contains('disabled')) {
                this.fileInput.click();
            }
        });

        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));

        // Clear button
        this.clearBtn.addEventListener('click', () => this.clearImage());

        // Identify button
        this.identifyBtn.addEventListener('click', () => this.identifyInsect());

        // Retry button
        this.retryBtn.addEventListener('click', () => this.resetToUpload());
    }

    // ===== API Key Management =====
    loadSavedApiKey() {
        const savedKey = localStorage.getItem('kindwise_insect_api_key');
        if (savedKey) {
            this.apiKey = savedKey;
            this.apiKeyInput.value = savedKey;
            this.rememberKey.checked = true;
        }
    }

    saveApiKey() {
        const key = this.apiKeyInput.value.trim();
        
        if (!key) {
            this.showToast('Please enter an API key', 'warning');
            return;
        }

        this.apiKey = key;

        if (this.rememberKey.checked) {
            localStorage.setItem('kindwise_insect_api_key', key);
        } else {
            localStorage.removeItem('kindwise_insect_api_key');
        }

        this.updateApiStatus();
        this.showToast('API key saved successfully!', 'success');
    }

    toggleApiKeyVisibility() {
        const input = this.apiKeyInput;
        const icon = this.toggleApiKey.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    updateApiStatus() {
        this.apiStatus.classList.remove('not-configured', 'configured', 'error');
        
        if (this.apiKey) {
            this.apiStatus.classList.add('configured');
            this.apiStatus.innerHTML = '<i class="fas fa-circle"></i><span>API key configured - Ready to identify!</span>';
            this.uploadArea.classList.remove('disabled');
            this.identifyBtn.disabled = false;
        } else {
            this.apiStatus.classList.add('not-configured');
            this.apiStatus.innerHTML = '<i class="fas fa-circle"></i><span>API key not configured</span>';
        }
    }

    // ===== Drag & Drop Handlers =====
    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.uploadArea.classList.contains('disabled')) {
            this.uploadArea.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        this.uploadArea.classList.remove('drag-over');

        if (!this.apiKey) {
            this.showToast('Please configure your API key first', 'warning');
            return;
        }

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        if (!this.apiKey) {
            this.showToast('Please configure your API key first', 'warning');
            this.fileInput.value = '';
            return;
        }

        const files = e.target.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    processFile(file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            this.showToast('Please upload a valid image file (JPG, PNG, or WEBP)', 'error');
            return;
        }

        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            this.showToast('Image size must be less than 10MB', 'error');
            return;
        }

        this.currentFile = file;

        // Convert to base64
        const reader = new FileReader();
        reader.onload = (e) => {
            this.currentBase64 = e.target.result;
            this.showPreview(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    showPreview(imageData) {
        this.previewImage.src = imageData;
        this.uploadArea.style.display = 'none';
        this.previewArea.style.display = 'block';
        this.resultsSection.style.display = 'none';
        this.showToast('Image loaded! Click "Identify Insect" to analyze.', 'success');
    }

    clearImage() {
        this.currentFile = null;
        this.currentBase64 = null;
        this.fileInput.value = '';
        this.previewImage.src = '';
        this.previewArea.style.display = 'none';
        this.uploadArea.style.display = 'block';
        this.resultsSection.style.display = 'none';
    }

    // ===== Insect Identification =====
    async identifyInsect() {
        if (!this.apiKey) {
            this.showToast('Please configure your API key first', 'warning');
            return;
        }

        if (!this.currentBase64) {
            this.showToast('Please upload an image first', 'error');
            return;
        }

        // Show results section with loading state
        this.resultsSection.style.display = 'flex';
        this.loadingState.style.display = 'block';
        this.resultsContent.style.display = 'none';
        this.errorState.style.display = 'none';

        // Scroll to results
        this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

        try {
            const result = await this.callKindwiseAPI();
            this.displayResults(result);
        } catch (error) {
            console.error('Kindwise API error:', error);
            this.showError(error.message || 'Unable to identify the insect. Please try again.');
        }
    }

    async callKindwiseAPI() {
        // Extract base64 data (remove data URL prefix)
        const base64Data = this.currentBase64.split(',')[1];

        // Prepare request body according to Kindwise API documentation
        const requestBody = {
            images: [base64Data],
            similar_images: true
        };

        console.log('🐛 Calling Kindwise Insect API:', this.apiConfig.url);

        const response = await fetch(this.apiConfig.url, {
            method: 'POST',
            headers: {
                'Api-Key': this.apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        console.log('📡 API Response Status:', response.status);

        if (!response.ok) {
            let errorMessage = `API error: ${response.status}`;
            
            try {
                const errorData = await response.json();
                console.log('❌ Error response:', errorData);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                // Could not parse error response
            }
            
            if (response.status === 401) {
                throw new Error('Invalid API key. Please check your Kindwise API key.');
            } else if (response.status === 403) {
                throw new Error('Access forbidden. Please verify your API key permissions.');
            } else if (response.status === 404) {
                throw new Error('API endpoint not found. Please check the API URL configuration.');
            } else if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else if (response.status === 400) {
                throw new Error(errorMessage || 'Invalid request. Please check the image format.');
            } else {
                throw new Error(errorMessage);
            }
        }

        const data = await response.json();
        console.log('✅ API Response Data:', data);

        // Check if results were returned
        if (!data.result || !data.result.classification || !data.result.classification.suggestions || data.result.classification.suggestions.length === 0) {
            throw new Error('No insect detected in the image. Please try a clearer photo with the insect clearly visible.');
        }

        // Format the response
        return this.formatKindwiseResponse(data);
    }

    formatKindwiseResponse(data) {
        const suggestions = data.result.classification.suggestions;
        const topResult = suggestions[0];
        const alternatives = suggestions.slice(1, 5);

        // Get additional details from top result
        const details = topResult.details || {};
        const taxonomy = details.taxonomy || {};

        return {
            success: true,
            source: this.apiConfig.name,
            insect: {
                commonName: details.common_names?.[0] || topResult.name || 'Unknown Insect',
                scientificName: taxonomy.scientific_name || topResult.name || '',
                confidence: Math.round(topResult.probability * 100),
                kingdom: taxonomy.kingdom || '',
                phylum: taxonomy.phylum || '',
                class: taxonomy.class || '',
                order: taxonomy.order || '',
                family: taxonomy.family || '',
                genus: taxonomy.genus || '',
                description: details.description?.value || '',
                wikiUrl: details.url || '',
                gbifId: details.gbif_id || null,
                commonNames: details.common_names || []
            },
            similarImages: topResult.similar_images || [],
            alternatives: alternatives.map(alt => {
                const altDetails = alt.details || {};
                const altTaxonomy = altDetails.taxonomy || {};
                return {
                    name: altDetails.common_names?.[0] || alt.name,
                    scientificName: altTaxonomy.scientific_name || alt.name,
                    confidence: Math.round(alt.probability * 100)
                };
            }),
            inputImage: data.input?.images?.[0] || null
        };
    }

    displayResults(result) {
        this.loadingState.style.display = 'none';
        this.errorState.style.display = 'none';
        this.resultsContent.style.display = 'block';

        const insect = result.insect;

        // Update insect name and scientific name
        document.getElementById('insectName').textContent = insect.commonName;
        document.getElementById('scientificName').textContent = insect.scientificName;

        // Update insect image if similar images available
        const insectImageResult = document.getElementById('insectImageResult');
        if (result.similarImages && result.similarImages.length > 0) {
            insectImageResult.innerHTML = `<img src="${result.similarImages[0].url}" alt="${insect.commonName}">`;
        } else {
            insectImageResult.innerHTML = '<i class="fas fa-bug"></i>';
        }

        // Update confidence bar with animation
        const confidenceBar = document.getElementById('confidenceBar');
        const confidenceValue = document.getElementById('confidenceValue');
        
        confidenceBar.style.width = '0%';
        confidenceValue.textContent = '0%';

        // Animate confidence bar
        setTimeout(() => {
            confidenceBar.style.width = `${insect.confidence}%`;
            this.animateValue(confidenceValue, 0, insect.confidence, 1000);
        }, 100);

        // Update confidence bar color based on value
        if (insect.confidence >= 80) {
            confidenceBar.style.background = 'linear-gradient(90deg, #4caf50, #8bc34a)';
        } else if (insect.confidence >= 50) {
            confidenceBar.style.background = 'linear-gradient(90deg, #ff9800, #ffc107)';
        } else {
            confidenceBar.style.background = 'linear-gradient(90deg, #f44336, #ff5722)';
        }

        // Update taxonomy info
        const taxonomyGrid = document.getElementById('taxonomyGrid');
        taxonomyGrid.innerHTML = '';

        const taxonomyItems = [
            { label: 'Kingdom', value: insect.kingdom },
            { label: 'Phylum', value: insect.phylum },
            { label: 'Class', value: insect.class },
            { label: 'Order', value: insect.order },
            { label: 'Family', value: insect.family },
            { label: 'Genus', value: insect.genus }
        ];

        taxonomyItems.forEach(item => {
            if (item.value && item.value !== '') {
                const div = document.createElement('div');
                div.className = 'taxonomy-item';
                div.innerHTML = `
                    <div class="label">${item.label}</div>
                    <div class="value">${item.value}</div>
                `;
                taxonomyGrid.appendChild(div);
            }
        });

        // Update description
        const insectDescription = document.getElementById('insectDescription');
        const descriptionText = document.getElementById('descriptionText');
        
        if (insect.description) {
            insectDescription.style.display = 'block';
            descriptionText.textContent = insect.description;
        } else {
            insectDescription.style.display = 'none';
        }

        // Update similar images
        const similarImages = document.getElementById('similarImages');
        const similarImagesGrid = document.getElementById('similarImagesGrid');
        
        if (result.similarImages && result.similarImages.length > 1) {
            similarImages.style.display = 'block';
            similarImagesGrid.innerHTML = '';
            
            result.similarImages.slice(0, 4).forEach(img => {
                const div = document.createElement('div');
                div.className = 'similar-image-item';
                div.innerHTML = `<img src="${img.url}" alt="Reference image" loading="lazy">`;
                similarImagesGrid.appendChild(div);
            });
        } else {
            similarImages.style.display = 'none';
        }

        // Update alternative matches
        const alternativeMatches = document.getElementById('alternativeMatches');
        const matchesList = document.getElementById('matchesList');

        if (result.alternatives && result.alternatives.length > 0) {
            alternativeMatches.style.display = 'block';
            matchesList.innerHTML = '';

            result.alternatives.forEach(alt => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <div>
                        <span class="match-name">${alt.name}</span>
                        ${alt.scientificName && alt.scientificName !== alt.name ? 
                            `<br><small style="color: var(--light-green); font-style: italic;">${alt.scientificName}</small>` : ''}
                    </div>
                    <span class="match-confidence">${alt.confidence}%</span>
                `;
                matchesList.appendChild(li);
            });
        } else {
            alternativeMatches.style.display = 'none';
        }

        // Update API source
        document.getElementById('apiSource').textContent = result.source;

        this.showToast('🐛 Insect identified successfully!', 'success');
    }

    animateValue(element, start, end, duration) {
        const range = end - start;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.round(start + range * easeOutQuart);
            
            element.textContent = `${current}%`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    showError(message) {
        this.loadingState.style.display = 'none';
        this.resultsContent.style.display = 'none';
        this.errorState.style.display = 'block';
        document.getElementById('errorMessage').textContent = message;

        // Update API status if key is invalid
        if (message.includes('Invalid API key') || message.includes('Access forbidden')) {
            this.apiStatus.classList.remove('not-configured', 'configured');
            this.apiStatus.classList.add('error');
            this.apiStatus.innerHTML = '<i class="fas fa-circle"></i><span>Invalid API key</span>';
        }
    }

    resetToUpload() {
        this.resultsSection.style.display = 'none';
        this.uploadArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showToast(message, type = 'info') {
        this.toast.className = 'toast';
        if (type === 'error') {
            this.toast.classList.add('error');
        } else if (type === 'success') {
            this.toast.classList.add('success');
        } else if (type === 'warning') {
            this.toast.classList.add('warning');
        }
        
        this.toastMessage.textContent = message;
        this.toast.classList.add('show');

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3500);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new InsectIdentifier();
});