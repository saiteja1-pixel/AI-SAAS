/* ==========================================================================
   ImagiFlow AI - Interactive Logic Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Mobile Menu Toggle
    // ----------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('mobile-active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking links
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-active');
                mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ----------------------------------------------------------------------
    // 2. Hero Section Typing & Mockup Image Rotation
    // ----------------------------------------------------------------------
    const heroTyping = document.getElementById('hero-typing-prompt');
    const heroImage = document.getElementById('hero-showcase-image');

    const heroPrompts = [
        {
            text: "A premium-quality cyberpunk street scene, glowing neon signage in purple and cyan...",
            image: "assets/cyberpunk.png"
        },
        {
            text: "A cosmic fantasy landscape, giant bioluminescent mushrooms and trees, glowing river...",
            image: "assets/landscape.png"
        },
        {
            text: "A cute 3D claymation character, a small fluffy robot with big friendly eyes...",
            image: "assets/character.png"
        },
        {
            text: "A photorealistic close-up portrait of a female astronaut, spacesuit glowing panels...",
            image: "assets/portrait.png"
        }
    ];

    let currentPromptIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 50;

    function typeHeroPrompt() {
        if (!heroTyping || !heroImage) return;

        const currentPrompt = heroPrompts[currentPromptIndex];
        const displayText = currentPrompt.text;

        if (isDeleting) {
            heroTyping.textContent = displayText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30;
        } else {
            heroTyping.textContent = displayText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 50;
        }

        if (!isDeleting && charIndex === displayText.length) {
            // Finished typing: fade in image
            heroImage.src = currentPrompt.image;
            heroImage.classList.add('loaded');
            
            // Wait, then delete
            isDeleting = true;
            typingSpeed = 4000; // Pause showing the image
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting: change prompt index
            isDeleting = false;
            heroImage.classList.remove('loaded');
            currentPromptIndex = (currentPromptIndex + 1) % heroPrompts.length;
            typingSpeed = 500; // Small delay before typing next
        }

        setTimeout(typeHeroPrompt, typingSpeed);
    }

    // Initialize Hero Image load
    if (heroImage) {
        heroImage.src = heroPrompts[0].image;
        heroImage.classList.add('loaded');
        setTimeout(typeHeroPrompt, 3000);
    }

    // ----------------------------------------------------------------------
    // 3. Stats Counter Animation
    // ----------------------------------------------------------------------
    function animateCounters() {
        const imagesCounter = document.getElementById('stat-images');
        const usersCounter = document.getElementById('stat-users');

        if (imagesCounter) {
            let count = 10.0;
            const target = 15.4;
            const interval = setInterval(() => {
                count += 0.2;
                if (count >= target) {
                    imagesCounter.textContent = target.toFixed(1) + "M+";
                    clearInterval(interval);
                } else {
                    imagesCounter.textContent = count.toFixed(1) + "M+";
                }
            }, 60);
        }

        if (usersCounter) {
            let count = 400;
            const target = 642;
            const interval = setInterval(() => {
                count += 8;
                if (count >= target) {
                    usersCounter.textContent = target + "K+";
                    clearInterval(interval);
                } else {
                    usersCounter.textContent = count + "K+";
                }
            }, 50);
        }
    }

    // Trigger stats counter animation when entering viewport
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // ----------------------------------------------------------------------
    // 4. Interactive Playground Simulator
    // ----------------------------------------------------------------------
    const presetChips = document.querySelectorAll('.preset-chip');
    const userPromptTextarea = document.getElementById('user-prompt');
    const guidanceScale = document.getElementById('guidance-scale');
    const guidanceVal = document.getElementById('guidance-val');
    const generateBtn = document.getElementById('generate-btn');
    const displayImage = document.getElementById('display-image');
    const progressOverlay = document.getElementById('progress-overlay');
    const progressPercent = document.getElementById('progress-percent');
    const progressStatus = document.getElementById('progress-status');
    const spinnerFill = document.getElementById('spinner-fill');
    const activePromptPill = document.getElementById('active-prompt-pill');

    // Sync CFG slider value
    if (guidanceScale && guidanceVal) {
        guidanceScale.addEventListener('input', (e) => {
            guidanceVal.textContent = e.target.value;
        });
    }

    // Preset chips click logic
    presetChips.forEach(chip => {
        chip.addEventListener('click', () => {
            presetChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const promptText = chip.getAttribute('data-prompt');
            userPromptTextarea.value = promptText;
            
            // Update active pill label
            const chipName = chip.textContent;
            activePromptPill.innerHTML = `<i class="fa-solid fa-sparkles"></i> Preset: ${chipName}`;
        });
    });

    // Initialize prompt textarea with default active chip
    const activeChip = document.querySelector('.preset-chip.active');
    if (activeChip && userPromptTextarea) {
        userPromptTextarea.value = activeChip.getAttribute('data-prompt');
    }

    // Simulated AI Generation Pipeline
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            // Check if textarea is empty
            if (!userPromptTextarea.value.trim()) {
                userPromptTextarea.focus();
                userPromptTextarea.style.borderColor = 'red';
                setTimeout(() => userPromptTextarea.style.borderColor = '', 1500);
                return;
            }

            // Start generation animation
            generateBtn.disabled = true;
            progressOverlay.classList.add('active');

            let progress = 0;
            const duration = 2800; // 2.8 seconds total
            const intervalTime = 40;
            const steps = duration / intervalTime;
            const progressStep = 100 / steps;

            const progressMessages = [
                { limit: 15, msg: "Connecting to GPU cloud node..." },
                { limit: 35, msg: "Allocating H100 Tensor resources..." },
                { limit: 55, msg: "Initializing latent noise pipeline..." },
                { limit: 75, msg: "Performing diffusion steps (20/20)..." },
                { limit: 90, msg: "Decoding latents with VAE decoder..." },
                { limit: 100, msg: "Upscaling to high fidelity..." }
            ];

            const interval = setInterval(() => {
                progress += progressStep;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    setTimeout(() => {
                        // Complete generation
                        progressOverlay.classList.remove('active');
                        generateBtn.disabled = false;
                        
                        // Decide which image to display
                        let targetImage = "assets/cyberpunk.png";
                        
                        // Match prompts to select correct asset
                        const currentText = userPromptTextarea.value.toLowerCase();
                        if (currentText.includes('landscape') || currentText.includes('mushroom') || currentText.includes('cosmic')) {
                            targetImage = "assets/landscape.png";
                        } else if (currentText.includes('robot') || currentText.includes('claymation') || currentText.includes('character')) {
                            targetImage = "assets/character.png";
                        } else if (currentText.includes('astronaut') || currentText.includes('portrait') || currentText.includes('spacesuit')) {
                            targetImage = "assets/portrait.png";
                        } else {
                            // Default or random pick from existing high quality assets if it's custom
                            const assets = [
                                "assets/cyberpunk.png",
                                "assets/landscape.png",
                                "assets/character.png",
                                "assets/portrait.png"
                            ];
                            targetImage = assets[Math.floor(Math.random() * assets.length)];
                        }

                        // Animate image fade-in
                        displayImage.classList.remove('visible');
                        setTimeout(() => {
                            displayImage.src = targetImage;
                            displayImage.classList.add('visible');
                            showToast("Image generated successfully in 2.8s!");
                        }, 200);

                    }, 400);
                }

                // Update text and numbers
                progressPercent.textContent = Math.round(progress) + "%";
                
                // SVG circular progress update
                // SVG perimeter is 2 * PI * r = 2 * 3.14159 * 45 = ~282.7
                const offset = 283 - (283 * progress) / 100;
                spinnerFill.style.strokeDashoffset = offset;

                // Status message update
                const currentMsg = progressMessages.find(m => progress <= m.limit);
                if (currentMsg) {
                    progressStatus.textContent = currentMsg.msg;
                }

            }, intervalTime);
        });
    }

    // ----------------------------------------------------------------------
    // 5. Community Gallery Filtering
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from all filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    // Add subtle entrance animation
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                        card.style.transition = 'all 0.4s ease';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ----------------------------------------------------------------------
    // 6. Copy Prompt & Toast Notifications
    // ----------------------------------------------------------------------
    const copyButtons = document.querySelectorAll('.copy-prompt-btn');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');

    function showToast(message) {
        if (!toast || !toastText) return;
        toastText.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    copyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering card hover
            const textToCopy = btn.getAttribute('data-copy');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast("Prompt copied to clipboard!");
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    });

    // ----------------------------------------------------------------------
    // 7. Pricing Toggle
    // ----------------------------------------------------------------------
    const pricingToggle = document.getElementById('pricing-toggle');
    const monthlyLabel = document.getElementById('monthly-label');
    const yearlyLabel = document.getElementById('yearly-label');
    
    const pricePro = document.getElementById('price-pro');
    const priceStudio = document.getElementById('price-studio');
    const billingPro = document.getElementById('billing-pro');
    const billingStudio = document.getElementById('billing-studio');

    function updatePricing(isYearly) {
        if (isYearly) {
            // 20% discount on $29/mo -> $23/mo, $99/mo -> $79/mo
            if (pricePro) pricePro.textContent = "23";
            if (priceStudio) priceStudio.textContent = "79";
            if (billingPro) billingPro.textContent = "/mo (billed annually)";
            if (billingStudio) billingStudio.textContent = "/mo (billed annually)";
            
            pricingToggle.classList.add('active');
            yearlyLabel.classList.add('active');
            monthlyLabel.classList.remove('active');
        } else {
            if (pricePro) pricePro.textContent = "29";
            if (priceStudio) priceStudio.textContent = "99";
            if (billingPro) billingPro.textContent = "/mo";
            if (billingStudio) billingStudio.textContent = "/mo";
            
            pricingToggle.classList.remove('active');
            yearlyLabel.classList.remove('active');
            monthlyLabel.classList.add('active');
        }
    }

    if (pricingToggle) {
        pricingToggle.addEventListener('click', () => {
            const isYearly = !pricingToggle.classList.contains('active');
            updatePricing(isYearly);
        });

        // Click labels directly
        monthlyLabel.addEventListener('click', () => updatePricing(false));
        yearlyLabel.addEventListener('click', () => updatePricing(true));
    }

    // ----------------------------------------------------------------------
    // 8. FAQ Accordion
    // ----------------------------------------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const faqAnswer = btn.nextElementSibling;
            const isOpen = faqItem.classList.contains('active');

            // Close all items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If it wasn't open, open it
            if (!isOpen) {
                faqItem.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            }
        });
    });

    // ----------------------------------------------------------------------
    // 9. Newsletter Email Form Validation
    // ----------------------------------------------------------------------
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterMessage = document.getElementById('newsletter-message');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailValue = newsletterEmail.value.trim();
            if (!emailValue) return;

            // Simple loading state
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Subscribing...';

            setTimeout(() => {
                // Success feedback
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                newsletterEmail.value = '';
                
                if (newsletterMessage) {
                    newsletterMessage.textContent = "✨ Welcome! Check your inbox to claim 50 free credits.";
                    newsletterMessage.className = "newsletter-success-msg success";
                    
                    setTimeout(() => {
                        newsletterMessage.textContent = "";
                        newsletterMessage.className = "newsletter-success-msg";
                    }, 5000);
                }
                showToast("Subscribed successfully!");
            }, 1200);
        });
    }

    // ----------------------------------------------------------------------
    // 10. Glowing Feature Cards Mouse Tracker Effect
    // ----------------------------------------------------------------------
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});
