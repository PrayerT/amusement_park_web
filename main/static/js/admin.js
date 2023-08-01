window.onload = function() {
    // 默认隐藏所有tab的内容
    document.querySelectorAll('.tab-content').forEach(content => {
        content.style.display = 'none';
    });

    // 默认显示第一个tab的内容
    document.querySelector('.tab-content').style.display = 'block';

    // 为每个tab添加点击事件
    document.querySelectorAll('#bottom-navigation .nav-item').forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();

            // 隐藏所有tab的内容
            document.querySelectorAll('.tab-content').forEach(content => {
                content.style.display = 'none';
            });

            // 显示被点击的tab的内容
            var tabContentId = this.getAttribute('href');
            document.querySelector(tabContentId).style.display = 'block';
        });
    });
}
