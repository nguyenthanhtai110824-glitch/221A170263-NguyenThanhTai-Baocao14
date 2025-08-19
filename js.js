document.addEventListener('DOMContentLoaded', () => {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImages = document.querySelectorAll('.main-image');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            const targetId = thumbnail.getAttribute('data-target');
            const mainImageContainer = thumbnail.closest('.product-images').querySelector('.main-image-container');
            const mainImage = mainImageContainer.querySelector('.main-image');
            const newImageSrc = thumbnail.src;

            // Chuyển ảnh và hiệu ứng fade
            if (mainImage.src !== newImageSrc) {
                mainImage.classList.remove('fade-in');
                mainImage.classList.add('fade-out');

                setTimeout(() => {
                    mainImage.src = newImageSrc;
                    mainImage.classList.remove('fade-out');
                    mainImage.classList.add('fade-in');
                }, 300);
            }

            // Cập nhật trạng thái active cho thumbnail
            const container = thumbnail.closest('.product-container');
            const allThumbnailsInContainer = container.querySelectorAll('.thumbnail');

            allThumbnailsInContainer.forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
        });
    });

    // Thêm chức năng phóng to ảnh khi click vào ảnh chính
    mainImages.forEach(image => {
        image.addEventListener('click', () => {
            image.classList.toggle('enlarged');
        });
    });

    // Đặt thumbnail đầu tiên là active khi trang web tải
    document.querySelectorAll('.product-container').forEach(container => {
        const firstThumbnail = container.querySelector('.thumbnail');
        if (firstThumbnail) {
            firstThumbnail.classList.add('active');
        }
    });
});