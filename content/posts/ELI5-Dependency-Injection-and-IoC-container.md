---
title: 'ELI5: Dependency Injection and IoC container'
date: 2025-08-10T18:30:00.000Z
tag:
  - technical
---

Dependency Injection, Beans, and IoC have always seemed like some of the fanciest buzzwords of the Spring Framework. However, they start to make sense when you use an analogy. So, I’ll explain them using the analogy of a movie night in a hostel with friends.

## Without Dependency Injection

If you have a projector and get the grand idea of hosting a movie night for your friends at hostel, you would naturally want to organise the entire night. You’d be responsible for arranging snacks, choosing the movie, and setting up the projector.

It already sounds hectic, time-consuming, tiring, and not the most efficient choice. It becomes even harder if, for example, you find out one of your friends has gone vegan and you now need to arrange different snacks.

## With Dependency Injection and IoC

If you created a group chat and distributed the work among your friends, organizing the event would be much easier. Someone could bring snacks and drinks, someone else could choose the movie, and others could set up the projector.

Here, you’ve handed over control to others. You don’t gather the items yourself. They’re given to you.

## Relation to the Spring Framework

1. The group chat is the IoC (Inversion of Control) container that organizes and assigns tasks.
2. Dependency Injection is like receiving the snacks, movie, and projector setup instead of fetching them yourself.
3. Your friends are like beans, managed by the group chat.
4. You’ve given control of the organization to your friends—that’s IoC in action.

## How it works in the Spring Framework

### Characters

* MovieNight: The main host
* SnackProvider: Someone who brings snacks
* MovieSelector: Someone who picks the movie

### Without Dependency Injection

```java
class SnackProvider {
    public void provideSnacks() {
        System.out.println("Bringing chips and ...");
    }
}

class MovieSelector {
    public void chooseMovie() {
        System.out.println("Choosing a sad movie (hint: Moonlight)...");
    }
}

public class MovieNight {
    private SnackProvider snacks = new SnackProvider();
    private MovieSelector movie = new MovieSelector();

    public void startNight() {
        snacks.provideSnacks();
        movie.chooseMovie();
        System.out.println("Movie night started");
    }
}
```

Problem: If you want to change the movie, you’d have to edit the class directly.

### With DI and IoC

```java
class SnackProvider {
  public void provideSnacks() {
    System.out.println("Bringing chips and ...");
  }
}

class MovieSelector {
  public void chooseMovie() {
    System.out.println("Choosing a sad movie (hint: Moonlight)...");
  }
}

public class MovieNight {
  private SnackProvider snacks;
  private MovieSelector movie;

  // Constructor injection
  public MovieNight(SnackProvider snacks, MovieSelector movie) {
    this.snacks = snacks;
    this.movie = movie;
  }

  public void startNight() {
    snacks.provideSnacks();
    movie.chooseMovie();
    System.out.println("Movie night started");
  }
}

```

Main class:

```java
public class Main {
    public static void main(String[] args) {
        SnackProvider snacks = new SnackProvider();
        MovieSelector movie = new MovieSelector();
        MovieNight movieNight = new MovieNight(snacks, movie);
        movieNight.startNight();
    }
}
```

In the above code, MovieNight didn’t create SnackProvider or MovieSelector. Instead, they were injected through the constructor. This makes it easy to swap these classes with alternatives like HealthySnacks or HorrorMovieSelector.

### In Spring Framework

Spring automates this process using annotations:

* Mark classes with @Component or @Service.
* Use @Autowired to tell Spring to inject dependencies.
* Spring is essentially the group chat manager that organizes everything.

```java
@Component
public class MovieNight {
    @Autowired
    private SnackProvider snacks;
    @Autowired
    private MovieSelector movie;

    public void startNight() {
        snacks.provideSnacks();
        movie.chooseMovie();
        System.out.println("Movie night started");
    }
}
```

### Using Interfaces

There are two types of coupling: tightly coupled and loosely coupled.

* In tightly coupled systems, classes depend on each other, so a change in one requires changes in the other.
* Our goal is loose coupling, which is generally achieved using interfaces.

Using interfaces allows flexibility and testability. In Spring, dependency injection works hand-in-hand with interfaces to make it easy to swap implementations.

### Why Use Interfaces?

* If someone brings chicken wings but three of your friends are vegetarian, the snack needs to change.
* Without interfaces, you’d need to rewrite the main class (because it’s tightly coupled).
* With interfaces, the main class doesn’t care who brings the snacks. It just needs an implementation of SnackProvider. This makes swapping implementations for testing or upgrades much easier.

```java
// Define interfaces
public interface SnackProvider {
    void provideSnacks();
}

public interface MovieSelector {
    void chooseMovie();
}

// Create implementations
public class VegFoodProvider implements SnackProvider {
  public void provideSnacks() {
    System.out.println("Bringing veg pizza...");
  }
}

public class NonvegFoodProvider implements SnackProvider {
  public void provideSnacks() {
    System.out.println("Bringing chicken wings...");
  }
}

public class SadMovieSelector implements MovieSelector {
  public void chooseMovie() {
    System.out.println("Choosing a sad movie...");
  }
}

public class HorrorMovieSelector implements MovieSelector {
  public void chooseMovie() {
    System.out.println("Choosing a horror movie...");
  }
}

```

```java
// Injecting dependencies
public class MovieNight {
    private SnackProvider snacks;
    private MovieSelector movie;

    // Constructor injection
    public MovieNight(SnackProvider snacks, MovieSelector movie) {
        this.snacks = snacks;
        this.movie = movie;
    }

    public void startNight() {
        snacks.provideSnacks();
        movie.chooseMovie();
        System.out.println("Movie night started");
    }
}
```

Main class (manual IoC container):

```java
public class Main {
  public static void main(String[] args) {
        SnackProvider snacks = new VegFoodProvider();
        MovieSelector movie = new SadMovieSelector();

        MovieNight night = new MovieNight(snacks, movie);
    night.startNight();
  }
}

```

Currently, the instances are created manually, so beans haven’t been used yet.

* A bean is simply a Java object that is managed (created, updated, deleted) by the Spring Framework. With beans, Spring will automatically create and inject the right implementations.

We use:

* @Component to register classes as beans.
* @Autowired to inject dependencies.
* @Primary to specify which dependency to inject when there are multiple choices.
* spring boot code:

```java
//spring boot entry point: MovieNightApp.java
package com.example.movienight;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
public class MovieNightApp {
  public static void main(String[] args) {
    SpringApplication.run(MovieNightApp.class, args);
  }
}
```

```java
//main class with DI: MovieNight.java
package com.example.movienight;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class MovieNight{
	private final SnackProvider snacks;
	private final MovieSelector movie;
	
	@Autowired
	public MovieNight(SnackProvider snacks, MovieSelector movie){
		this.snacks = snacks;
		this.movie = movie;
		
		startNight();
	}
	
	public void startNight(){
		snacks.provideSnacks();
		movie.chooseMovie();
		System.out.println("movie night started");
	}
} 
//define interfaces
public interface SnackProvider{
	void provideSnacks();
}

public interface MovieSelector{
	void chooseMovie();
}

//create implementations
@Component
@Primary
public class VegFoodProvider implements SnackProvider{
	public void provideSnacks(){
		System.out.println("Bringing veg pizza...");
	}
}

@Component
public class NonvegFoodProvider implements SnackProvider{
	public void provideSnacks(){
		System.out.println("Bringing chicken wings...");
	}
}

@Component
@Primary
public class SadMovieSelector implements MovieSelector{
	public void chooseMovie(){
		System.out.println("Choosing a sad movie...");
	}
}

@Component
public class HorrorMovieSelector implements MovieSelector{
	public void chooseMovie(){
		System.out.println("Choosing a horror movie...");
	}
}
```

### Conclusion

So there you have it! Now, dependency injection and IoC containers are no longer buzzwords that could confuse you at networking events (if they’re ever even mentioned—which, honestly, I have no clue about). The main takeaway is that even your lengthy classes and objects like a little help from their friends (aka interfaces).
