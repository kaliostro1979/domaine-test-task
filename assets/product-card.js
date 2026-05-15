class CardProduct extends HTMLElement {
    constructor() {
        super();
        this.onCardClick = this.onCardClick.bind(this);
        this.onCardKeyDown = this.onCardKeyDown.bind(this);
        this.onImageHoverEnter = this.onImageHoverEnter.bind(this);
        this.onImageHoverLeave = this.onImageHoverLeave.bind(this);
        this.image = null;
        this.hoverImage = null;
        this.activeColor = null;
    }

    connectedCallback() {
        this.image = this.querySelector('[data-product-card-image]');
        this.hoverImage = this.querySelector('[data-product-card-hover-image]');
        this.activeColor = this.querySelector('[data-product-card-color][aria-pressed="true"]');
        this.addEventListener('click', this.onCardClick);
        this.addEventListener('keydown', this.onCardKeyDown);

        if (this.image) {
            this.image.parentElement.addEventListener('mouseenter', this.onImageHoverEnter);
            this.image.parentElement.addEventListener('mouseleave', this.onImageHoverLeave);
            this.image.parentElement.addEventListener('focusin', this.onImageHoverEnter);
            this.image.parentElement.addEventListener('focusout', this.onImageHoverLeave);
        }
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.onCardClick);
        this.removeEventListener('keydown', this.onCardKeyDown);

        if (this.image) {
            this.image.parentElement.removeEventListener('mouseenter', this.onImageHoverEnter);
            this.image.parentElement.removeEventListener('mouseleave', this.onImageHoverLeave);
            this.image.parentElement.removeEventListener('focusin', this.onImageHoverEnter);
            this.image.parentElement.removeEventListener('focusout', this.onImageHoverLeave);
        }
    }

    onCardClick(event) {
        const colorButton = event.target.closest('[data-product-card-color]');

        if (colorButton && this.contains(colorButton)) {
            event.preventDefault();
            event.stopPropagation();

            if (colorButton !== this.activeColor) {
                this.setActiveColor(colorButton);
                this.updateImage(colorButton);
            }

            return;
        }

        if (this.isInteractiveElement(event.target)) {
            return;
        }

        this.goToProduct();
    }

    onCardKeyDown(event) {
        if (event.target !== this || event.key !== 'Enter') {
            return;
        }

        event.preventDefault();
        this.goToProduct();
    }

    isInteractiveElement(element) {
        return Boolean(element.closest('a, button, input, select, textarea, label, summary'));
    }

    goToProduct() {
        if (!this.dataset.productUrl) {
            return;
        }

        window.location.href = this.dataset.productUrl;
    }

    setActiveColor(colorButton) {
        if (this.activeColor) {
            this.activeColor.classList.remove('tw-border-[#0A4874]');
            this.activeColor.classList.add('tw-border-transparent');
            this.activeColor.setAttribute('aria-pressed', 'false');
        }

        colorButton.classList.remove('tw-border-transparent');
        colorButton.classList.add('tw-border-[#0A4874]');
        colorButton.setAttribute('aria-pressed', 'true');
        this.activeColor = colorButton;
    }

    updateImage(colorButton) {
        if (!this.image || !colorButton.dataset.imageSrc) {
            return;
        }

        this.image.src = colorButton.dataset.imageSrc;

        if (colorButton.dataset.imageSrcset) {
            this.image.srcset = colorButton.dataset.imageSrcset;
        }

        if (colorButton.dataset.imageAlt) {
            this.image.alt = colorButton.dataset.imageAlt;
        }

        this.updateHoverImage(colorButton);
    }

    updateHoverImage(colorButton) {
        if (!this.hoverImage) {
            return;
        }

        this.onImageHoverLeave();

        if (!colorButton.dataset.hoverSrc) {
            this.hoverImage.classList.add('tw-hidden');
            this.hoverImage.removeAttribute('src');
            this.hoverImage.removeAttribute('srcset');
            return;
        }

        this.hoverImage.src = colorButton.dataset.hoverSrc;

        if (colorButton.dataset.hoverSrcset) {
            this.hoverImage.srcset = colorButton.dataset.hoverSrcset;
        }

        this.hoverImage.classList.remove('tw-hidden');
    }

    onImageHoverEnter() {
        if (!this.image || !this.hoverImage || this.hoverImage.classList.contains('tw-hidden')) {
            return;
        }

        this.image.classList.remove('tw-opacity-100');
        this.image.classList.add('tw-opacity-0');
        this.hoverImage.classList.remove('tw-opacity-0');
        this.hoverImage.classList.add('tw-opacity-100');
    }

    onImageHoverLeave() {
        if (!this.image || !this.hoverImage) {
            return;
        }

        this.hoverImage.classList.remove('tw-opacity-100');
        this.hoverImage.classList.add('tw-opacity-0');
        this.image.classList.remove('tw-opacity-0');
        this.image.classList.add('tw-opacity-100');
    }
}

if (!customElements.get('product-card')) {
    customElements.define('product-card', CardProduct);
}
