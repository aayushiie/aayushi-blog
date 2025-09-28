---
title: I made my first game with Pygame
date: 2025-06-05T18:30:00.000Z
tag:
  - technical
  - learning
---

(This is a disclaimer for all the real game developers: I'm not a gaming person, and I don't use Godot or Unity. I only make games that I enjoy playing and use modules like Pure CSS and Pygame.)

#### About the game

Space Invaders is my first game that I developed with Pygame. It's the classic space-person-shooting-aliens game. I added music and sound effects to make it more engaging. Overall, it was quite fun making this game. Now I play it during long calls or boring lectures. I think that's the main reason why anything gets created these days: to escape the inevitability of our doomed existence.

#### How to play it

This is the link to my *[GitHub repo](https://github.com/aayushiie/space-invaders/tree/main)* for the game. All the steps are already available in the README file. I also made a guide explaining every line of code (which I wrote as I was learning).

You can also uncomment these lines to let the game end, instead of running forever.

```python
# remove comment from this block
	if enemyY[i] > 440:
        for j in range(num_of_enemies):
        	enemyY[j] = 2000 
        game_over_text()
        break
```

#### What I'll improve later

* My code is sloppy right now. I didn't even write a main function, so I'll fix that soon.
* I'll also add a reset game button

Check it out! It's fun! Byeeee :)
