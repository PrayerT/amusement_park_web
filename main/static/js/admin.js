var modal;
window.onload = function() {
    modal = document.getElementById("myModal");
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

// 获取模态框
var modal = document.getElementById("myModal");

// 获取关闭按钮
var span = document.getElementsByClassName("close")[0];

// 打开模态框
function openModal() {
  modal.style.display = "block";
}

// 点击关闭按钮关闭模态框
span.onclick = function() {
  modal.style.display = "none";
}

// 点击模态框外部关闭模态框
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

function getCookie(name) {
    var cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        var cookies = document.cookie.split(';');
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

function createUser() {
    var form = document.forms[0];
    var lname = form.elements['lname'].value;
    var gender;
    if (document.getElementById('male').checked) {
        gender = document.getElementById('male').value;
    } else if (document.getElementById('female').checked) {
        gender = document.getElementById('female').value;
    }
    var phone = form.elements['phone'].value;

    var user = {
        last_name: lname,
        username: phone,
        gender: gender,
        balance: 0,
        password: '123456',
        user_level: 0,   //新添加的字段
        completed_achievements: 0,
        owned_items: 0,
        gold_coins: 0
    };

    fetch('/create_user/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify(user),
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        // 在这里你可以处理服务器返回的数据
        // 如果成功添加用户，关闭模态框并刷新用户列表
        if (data.message === 'User created successfully.') {
            modal.style.display = "none"; // 关闭模态框
            refreshUsers(); // 刷新用户列表
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        // 在这里你可以处理错误
    });
}

function deleteUser(username) {
    fetch('/delete_user/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify({username: username}),
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        // 在这里你可以处理服务器返回的数据
        // 例如，你可能想要重新加载页面来显示更新后的用户列表
        refreshUsers();
    })
    .catch((error) => {
        console.error('Error:', error);
        // 在这里你可以处理错误
    });
}

function updateTable(users) {
    let table = document.querySelector('.table-wrapper table tbody');
    table.innerHTML = '';  // 清空当前表格内容
    for (let i = 0; i < users.length; i++) {
        let user = users[i];
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${user.last_name} ${user.userprofile__gender == 'male' ? '先生' : '女士'}</td>
            <td>${user.username}</td>
            <td>${user.last_login ? new Date(user.last_login).toLocaleString() : '未登录过'}</td>
            <td>${new Date(user.date_joined).toLocaleString()}</td>
            <td>${user.userprofile__balance}元</td>
            <td>${user.userprofile__user_level}</td>
            <td>${user.userprofile__completed_achievements}</td>
            <td>${user.userprofile__owned_items}</td>
            <td>${user.userprofile__gold_coins}</td>
            <td><img src="${deleteImgUrl}" class="deleteBtn" onclick="deleteUser('${user.username}')"></td>
            <td><img src="${resetImgUrl}" class="resetBtn" onclick="resetPassword('${user.username}')"></td>
        `;
        table.appendChild(row);
    }
}

// 点击搜索按钮时调用searchUser函数
document.getElementById('searchBtn').addEventListener('click', searchUser);

// 添加一个函数来获取并更新全部用户
function refreshUsers() {
    fetch('/get_all_users/')
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            updateTable(data.users);
        } else {
            console.error('Failed to get all users.');
        }
    });
}

function searchUser() {
    let searchBox = document.querySelector('#searchBox');
    let searchValue = searchBox.value.trim();

    if (searchValue) {
        fetch(`/search/?q=${searchValue}`)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                console.error('Failed to search users: ' + data.error);
            } else {
                updateTable(data);
            }
        });
    } else {
        refreshUsers();
    }
}

// 在刷新按钮的点击事件中调用refreshUsers函数
document.querySelector('#refreshBtn').addEventListener('click', refreshUsers);

function resetPassword(username) {
    fetch('/reset_password/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify({username: username}),
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        // 在这里你可以处理服务器返回的数据
        // 如果成功重置密码，你可以显示一个通知
        if (data.message === 'Password reset successfully.') {
            alert('Password reset successfully for ' + username);
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        // 在这里你可以处理错误
    });
}
