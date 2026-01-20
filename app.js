// Stratos AI - Memecoin Trading Assistant
// Front-end only implementation

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const connectWalletBtn = document.getElementById('connectWalletBtn');
    const walletModal = document.getElementById('walletModal');
    const closeModal = document.getElementById('closeModal');
    const phantomConnect = document.getElementById('phantomConnect');
    const cancelConnect = document.getElementById('cancelConnect');
    const approveConnect = document.getElementById('approveConnect');
    const chatMessages = document.getElementById('chatMessages');
    const walletStatus = document.querySelector('.wallet-status');
    
    // Modal steps
    const modalStep1 = document.getElementById('modalStep1');
    const modalStep2 = document.getElementById('modalStep2');
    const modalStep3 = document.getElementById('modalStep3');
    
    // State
    let isWalletConnected = false;
    let hasAttemptedInput = false;
    
    // Auto-resize textarea
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
    
    // Show modal when user tries to type without connected wallet
    chatInput.addEventListener('focus', () => {
        if (!isWalletConnected) {
            showModal();
            chatInput.blur();
        }
    });
    
    chatInput.addEventListener('click', () => {
        if (!isWalletConnected) {
            showModal();
        }
    });
    
    // Send button click
    sendBtn.addEventListener('click', () => {
        if (!isWalletConnected) {
            showModal();
            return;
        }
        sendMessage();
    });
    
    // Enter to send (Shift+Enter for new line)
    chatInput.addEventListener('keydown', (e) => {
        if (!isWalletConnected) {
            e.preventDefault();
            showModal();
            return;
        }
        
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Connect wallet button in header
    connectWalletBtn.addEventListener('click', showModal);
    
    // Modal functions
    function showModal() {
        resetModalSteps();
        walletModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function hideModal() {
        walletModal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(resetModalSteps, 300);
    }
    
    function resetModalSteps() {
        modalStep1.classList.remove('hidden');
        modalStep2.classList.add('hidden');
        modalStep3.classList.add('hidden');
    }
    
    function goToStep(step) {
        modalStep1.classList.add('hidden');
        modalStep2.classList.add('hidden');
        modalStep3.classList.add('hidden');
        
        if (step === 1) modalStep1.classList.remove('hidden');
        if (step === 2) modalStep2.classList.remove('hidden');
        if (step === 3) modalStep3.classList.remove('hidden');
    }
    
    // Close modal
    closeModal.addEventListener('click', hideModal);
    
    // Click outside to close
    walletModal.addEventListener('click', (e) => {
        if (e.target === walletModal) {
            hideModal();
        }
    });
    
    // Escape to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && walletModal.classList.contains('active')) {
            hideModal();
        }
    });
    
    // Phantom wallet connect flow
    phantomConnect.addEventListener('click', () => {
        goToStep(2);
    });
    
    // Cancel button
    cancelConnect.addEventListener('click', () => {
        goToStep(1);
    });
    
    // Approve access
    approveConnect.addEventListener('click', () => {
        goToStep(3);
        
        // Simulate connection process
        setTimeout(() => {
            // Simulate successful connection
            isWalletConnected = true;
            hideModal();
            updateWalletUI();
            showWelcomeMessage();
        }, 2500);
    });
    
    // Update wallet UI after connection
    function updateWalletUI() {
        walletStatus.classList.remove('disconnected');
        walletStatus.classList.add('connected');
        walletStatus.innerHTML = `
            <div class="status-dot"></div>
            <span>Connected</span>
        `;
        
        connectWalletBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <path d="M22 4L12 14.01l-3-3"/>
            </svg>
            <span>Connected</span>
        `;
        connectWalletBtn.style.borderColor = 'var(--success)';
        connectWalletBtn.style.color = 'var(--success)';
    }
    
    // Show welcome message after connection
    function showWelcomeMessage() {
        // Clear welcome section
        const welcomeSection = document.querySelector('.welcome-section');
        if (welcomeSection) {
            welcomeSection.style.opacity = '0';
            welcomeSection.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                welcomeSection.remove();
                addBotMessage(`Welcome to Stratos AI! I've successfully connected to your Phantom wallet. I can now analyze your trading patterns and provide personalized insights for memecoin trading.

What would you like to know? You can ask me about:
• Current market trends for any memecoin
• Analysis of your trading history
• Entry and exit strategies
• Risk assessment for specific tokens`);
            }, 300);
        }
    }
    
    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addUserMessage(message);
        chatInput.value = '';
        chatInput.style.height = 'auto';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "I'm analyzing the market data for that token. Based on recent trading patterns, I can see some interesting momentum building. Would you like me to dive deeper into the technical indicators?",
                "Looking at your recent trades, I notice you've been focusing on early-stage memecoins. This can be profitable but carries higher risk. Would you like some strategies to manage your exposure?",
                "That's a great question about the current market. The memecoin sector has seen increased volatility recently. I can provide a detailed breakdown of the top performers if you're interested.",
                "Based on the on-chain data I'm seeing, there's significant whale activity on several tokens. Want me to highlight which ones might be worth watching?",
                "Your portfolio shows a diversified approach to memecoin trading. I can suggest some optimizations based on your risk tolerance. Shall I proceed with the analysis?"
            ];
            
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addBotMessage(randomResponse);
        }, 1000 + Math.random() * 1000);
    }
    
    // Add user message to chat
    function addUserMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
            </div>
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }
    
    // Add bot message to chat
    function addBotMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
            </div>
            <div class="message-content">
                <p>${text.replace(/\n/g, '<br>')}</p>
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }
    
    // Scroll chat to bottom
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Navigation buttons (just visual feedback, no functionality)
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});
