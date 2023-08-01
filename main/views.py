from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.contrib.auth import logout

# 假设你的管理员用户名如下
ADMIN_USERNAME = 'prayer'

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            if username == ADMIN_USERNAME:
                return redirect('admin_page')  # 请替换为你的管理员页面的URL名称
            else:
                return redirect('function_page') # 请替换为你的功能页面的URL名称
        else:
            # Invalid login
            return render(request, 'index.html', {'error': '无效的用户名或密码'})
    else:
        return render(request, 'index.html')

def function_page(request):
    if request.user.is_authenticated:
        return render(request, 'function.html')  # 请替换为你的功能页面的HTML文件名
    else:
        return redirect('login')

# 更新管理员视图
def admin_view(request):
    if request.user.is_authenticated and request.user.username == ADMIN_USERNAME:
        users = User.objects.all()
        return render(request, 'admin.html', {'users': users})
    else:
        return redirect('login')

def logout_view(request):
    logout(request)
    return redirect('login')