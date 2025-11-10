# 🎯 GuessThe_Number

A fun and interactive CLI-based number guessing game built with Node.js! Test your intuition and luck by guessing a randomly generated number between 1 and 100.

## �� Features

- **Three Difficulty Levels:**
  - 🟢 Easy: 10 chances to guess
  - 🟡 Medium: 5 chances to guess
  - 🔴 Hard: 3 chances to guess

- **Smart Feedback System:** Get hints whether your guess is too high or too low
- **Performance Tracking:** See how many attempts you took and the time elapsed
- **Replay Option:** Play multiple rounds without restarting the program

## 🚀 How to Run

1. Clone the repository:
```bash
git clone git@github.com:Aman-Rautela/GuessThe_Number.git
cd GuessThe_Number
```

2. Install dependencies (if any):
```bash
npm install
```

3. Run the game:
```bash
node guessGame.js
```

## 🎯 How to Play

1. Select your difficulty level (1 for Easy, 2 for Medium, 3 for Hard)
2. Start guessing numbers between 1 and 100
3. Follow the hints to narrow down your guess
4. Try to guess the correct number before running out of chances!
5. Choose to play again or exit after each round

## 📸 Gameplay Example

```
Welcome to the number guessing gamec
Try to guess the number between (1 - 100)
Choose the Difficulty accordingly 
    1: Easy(10 chances)
    2: Medium(5 chances)
    3: Hard(3 chances)
 => 2
Greatc! You have selected the Medium level,
NOW LET THE GAME BEGINc - 
Enter Your Guess -> 50
-------OOPSSSc! THE EXPECTED NUMBER IS GREATER THAT YOUR INPUT--------
Enter Your Guess -> 75
-------CONGRATULATIONS! YOU GUESSED THE CORREECT NUMBER IN 2 ATTEMPTS.--------
```

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **readline** module - For interactive CLI input

## 📝 Project Structure

```
GuessThe_Number/
├── guessGame.js      # Main game logic
├── package.json      # Project metadata and dependencies
├── package-lock.json # Dependency lock file
└── README.md         # Project documentation
```

## 🎓 Learning Outcomes

This project demonstrates:
- Working with Node.js built-in modules
- Handling user input in CLI applications
- Implementing game logic and state management
- Recursion and function callback patterns
- Time tracking and performance measurement

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available for learning purposes.

---

Built with 💙 by [Aman Rautela](https://github.com/Aman-Rautela) | [🗺️](https://roadmap.sh/projects/number-guessing-game)
