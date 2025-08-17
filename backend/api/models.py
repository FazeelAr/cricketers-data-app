from django.db import models


class Cricketer(models.Model):
    name = models.CharField(max_length=50, null=False)
    age = models.IntegerField()
    
    class Speciality(models.TextChoices):
        BATTER = 'batter', 'Batter'
        BOWLER = 'bowler', 'Bowler'
        ALLROUNDER = 'allrounder', 'Allrounder'
        KEEPER = 'keeper', 'Keeper'

    speciality = models.CharField(
        max_length=20,
        choices=Speciality.choices,
        default=Speciality.BATTER,
    )