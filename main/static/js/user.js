window.onload = function() {
    // 默认隐藏所有tab的内容
    document.querySelectorAll('.tab-content').forEach(content => {
        content.style.display = 'none';
    });

    // 默认显示第一个tab的内容
    document.querySelector('.tab-content').style.display = 'block';

    // 为每个tab添加点击事件
    document.querySelectorAll('.navigation .nav-item').forEach(tab => {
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

    // 从后端获取当前登录用户的数据，并使用这些数据来更新用户详细信息
    // fetchCurrentUser().then(user => {
    //     updateUserDetails(user);
    // });
}


function updateUserDetails(user) {
    let table = document.querySelector('.content .tab-content#details table tbody');
    table.innerHTML = '';  // 清空当前表格内容

    let properties = [
        ['注册时间：', new Date(user.date_joined).toLocaleString()],
        ['余额：', `${user.userprofile__balance}元`],
        ['用户等级：', user.userprofile__user_level],
        ['已完成成就：', user.userprofile__completed_achievements],
        ['拥有的道具：', user.userprofile__owned_items],
        ['金币数量：', user.userprofile__gold_coins],
    ];

    for (let [key, value] of properties) {
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${key}</td>
            <td>${value}</td>
        `;
        table.appendChild(row);
    }
}

// function fetchCurrentUser(searchText) {
//     return fetch(`/search_user?q=${searchText}`)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("Network response was not ok");
//             }
//             return response.json();
//         })
//         .then(data => {
//             // 这里的data就是你从后端得到的用户数据
//             if(data.error) {
//                 throw new Error(data.error);
//             }
//             return data;
//         });
// }
