from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('function/', views.function_page, name='function_page'),
    path('admin/', views.admin_view, name='admin_page'),
    path('logout/', views.logout_view, name='logout'),
    path('create_user/', views.create_user, name='create_user'),  # Add this line
    path('delete_user/', views.delete_user, name='delete_user'),
]
