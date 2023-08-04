from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

class UserProfile(models.Model):
    GENDER_CHOICES = (
        ('male', '男'),
        ('female', '女'),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default='male')
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    # 新增字段
    user_level = models.IntegerField(default=1)
    completed_achievements = models.TextField(default='')  # 用于存储已完成成就的列表，可以使用JSON格式
    owned_items = models.TextField(default='')  # 用于存储拥有的道具列表，可以使用JSON格式
    gold_coins = models.IntegerField(default=0)  # 用于存储金币数量

    @receiver(post_save, sender=User)
    def save_user_profile(sender, instance, **kwargs):
        if hasattr(instance, 'profile'):
            instance.profile.save()
