from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.contrib.auth import logout
from .models import UserProfile
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
from django.views.decorators.http import require_POST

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
        users = User.objects.select_related('userprofile').exclude(username=ADMIN_USERNAME).all()
        return render(request, 'admin.html', {'users': users})
    else:
        return redirect('login')

def logout_view(request):
    logout(request)
    return redirect('login')

@csrf_exempt
def create_user(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        last_name = data.get('last_name')
        username = data.get('username')
        gender = data.get('gender')
        password = data.get('password')

        if User.objects.filter(username=username).exists():
            return JsonResponse({'error': 'Username already exists.'})
        else:
            user = User.objects.create_user(username=username, password=password, last_name=last_name)
            user.save()

            profile, created = UserProfile.objects.get_or_create(user=user, defaults={'gender': gender, 'balance': 0})
            if not created:
                # 如果 UserProfile 已经存在，更新它
                profile.gender = gender
                profile.balance = 0
                profile.save()

            return JsonResponse({'message': 'User created successfully.'})
    else:
        return JsonResponse({'error': 'Invalid request method.'})



@require_POST
def delete_user(request):
    data = json.loads(request.body)
    username = data.get('username')
    User.objects.filter(username=username).delete()
    return JsonResponse({'message': 'User deleted successfully.'})