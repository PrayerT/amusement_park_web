from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.contrib.auth import logout
from .models import UserProfile
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.contrib.auth.hashers import make_password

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
                return redirect('user_page') # 请替换为你的功能页面的URL名称
        else:
            # Invalid login
            return render(request, 'index.html', {'error': '无效的用户名或密码'})
    else:
        return render(request, 'index.html')

def user_page(request):
    if request.user.is_authenticated:
        return render(request, 'user.html')  # 请替换为你的功能页面的HTML文件名
    else:
        return redirect('login')

def get_all_non_admin_users():
    return User.objects.select_related('userprofile').exclude(username=ADMIN_USERNAME).all()

def admin_view(request):
    if request.user.is_authenticated and request.user.username == ADMIN_USERNAME:
        users = get_all_non_admin_users()
        return render(request, 'admin.html', {'users': users})
    else:
        return redirect('login')

def get_all_users(request):
    users = get_all_non_admin_users()
    users_list = list(users.values('username', 'last_name', 'last_login', 'userprofile__gender', 'userprofile__balance', 
        'userprofile__user_level', 'userprofile__completed_achievements', 'userprofile__owned_items', 'userprofile__gold_coins'))
    return JsonResponse({'success': True, 'users': users_list})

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

            profile, created = UserProfile.objects.get_or_create(user=user, 
                defaults={
                    'gender': gender, 
                    'balance': 0, 
                    'user_level': 0, 
                    'completed_achievements': 0,
                    'owned_items': 0,
                    'gold_coins': 0
                })
            if not created:
                # 如果 UserProfile 已经存在，更新它
                profile.gender = gender
                profile.balance = 0
                profile.user_level = 0
                profile.completed_achievements = 0
                profile.owned_items = 0
                profile.gold_coins = 0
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

def search_user(request):
    search_text = request.GET.get('q', None)
    if search_text:
        users = User.objects.filter(username__icontains=search_text).exclude(username='prayer').values(
            'last_name', 'username', 'last_login', 'userprofile__gender', 'userprofile__balance',
            'userprofile__user_level', 'userprofile__completed_achievements', 'userprofile__owned_items', 'userprofile__gold_coins'
        )
        return JsonResponse(list(users), safe=False)
    else:
        return JsonResponse({'error': 'No search text provided.'})

@csrf_exempt
def reset_password(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        username = data.get('username')
        try:
            user = User.objects.get(username=username)
            user.password = make_password('123456')  # Reset password to '123456'
            user.save()
            return JsonResponse({'message': 'Password reset successfully.'}, status=200)
        except User.DoesNotExist:
            return JsonResponse({'error': 'User does not exist.'}, status=400)

def user_detail(request):
    return render(request, 'user_detail.html', {'user': request.user})
