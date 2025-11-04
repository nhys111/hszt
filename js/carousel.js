class Carousel {
    constructor(element) {
        this.carousel = element;
        this.images = this.carousel.querySelectorAll('.carousel-image');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.isPlaying = true;

        // 初始化轮播图
        this.init(); 
    }
 
    init() {
        // 创建控制按钮
        this.createControls();
        
        // 显示第一张图片
        this.showImage(this.currentIndex);
        
        // 开始自动播放
        this.startAutoPlay();
        
        // 添加事件监听
        this.addEventListeners();
    }

    createControls() {
        // 创建左右箭头
        const prevButton = document.createElement('button');
        prevButton.className = 'carousel-control prev';
        prevButton.innerHTML = '&#10094;';
        
        const nextButton = document.createElement('button');
        nextButton.className = 'carousel-control next';
        nextButton.innerHTML = '&#10095;';
        
        // 创建指示器
        const indicators = document.createElement('div');
        indicators.className = 'carousel-indicators';
        
        this.images.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'indicator';
            dot.dataset.index = index;
            indicators.appendChild(dot);
        });
        
        // 添加到轮播图容器
        this.carousel.appendChild(prevButton);
        this.carousel.appendChild(nextButton);
        this.carousel.appendChild(indicators);
    }

    showImage(index) {
        // 隐藏所有图片
        this.images.forEach(img => {
            img.style.display = 'none';
            img.style.opacity = '0';
        });
        
        // 显示当前图片
        this.images[index].style.display = 'block';
        setTimeout(() => {
            this.images[index].style.opacity = '1';
        }, 50);
        
        // 更新指示器
        const indicators = this.carousel.querySelectorAll('.indicator');
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
        
        this.currentIndex = index;
    }

    next() {
        let nextIndex = this.currentIndex + 1;
        if (nextIndex >= this.images.length) {
            nextIndex = 0;
        }
        this.showImage(nextIndex);
    }

    prev() {
        let prevIndex = this.currentIndex - 1;
        if (prevIndex < 0) {
            prevIndex = this.images.length - 1;
        }
        this.showImage(prevIndex);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            if (this.isPlaying) {
                this.next();
            }
        }, 3000);
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }

    addEventListeners() {
        // 左右箭头点击事件
        const prevButton = this.carousel.querySelector('.prev');
        const nextButton = this.carousel.querySelector('.next');
        
        prevButton.addEventListener('click', () => {
            this.prev();
            this.stopAutoPlay();
            this.startAutoPlay();
        });
        
        nextButton.addEventListener('click', () => {
            this.next();
            this.stopAutoPlay();
            this.startAutoPlay();
        });
        
        // 指示器点击事件
        const indicators = this.carousel.querySelectorAll('.indicator');
        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                const index = parseInt(indicator.dataset.index);
                this.showImage(index);
                this.stopAutoPlay();
                this.startAutoPlay();
            });
        });
        
        // 鼠标悬停暂停自动播放
        this.carousel.addEventListener('mouseenter', () => {
            this.isPlaying = false;
        });
        
        this.carousel.addEventListener('mouseleave', () => {
            this.isPlaying = true;
        });
    }
}

// 当DOM加载完成后初始化轮播图
document.addEventListener('DOMContentLoaded', () => {
    const carouselElement = document.querySelector('.carousel');
    if (carouselElement) {
        new Carousel(carouselElement);
    }
}); 