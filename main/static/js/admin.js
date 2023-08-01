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
        password: '123456'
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
        location.reload();
    })
    .catch((error) => {
        console.error('Error:', error);
        // 在这里你可以处理错误
    });
}
