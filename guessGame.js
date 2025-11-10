const readLine = require('readline');
console.log("Welcome to the number guessing game!!")
console.log("Try to guess the number between (1 - 100)");
const read = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});
function welcome(){
    read.question(`Choose the Difficulty accordingly \n
    1: Easy(10 chances)\n
    2: Medium(5 chances)\n
    3: Hard(3 chances)\n => `, (answer) =>{
        let difficultyLevel ;
        switch(answer){
            case '1':
                difficultyLevel = 'Easy'
                break;
            case '2':
                difficultyLevel = 'Medium'
                break;
            case '3':
                difficultyLevel = 'Hard'
                break;
            default:
                console.log(`---------------PLEASE ENTER THE VALID DIFFICULTY 
                    LEVEL FROM THE GIVEN RULES-----------`)
                return welcome();
        }
        const randomNumber = Math.floor(Math.random() * 100) + 1;
            console.log(`Great!!! You have selected the ${difficultyLevel} level,
                \nNOW LET THE GAME BEGIN!! - `);
            // console.log("difficultyLevel = ", difficultyLevel);
            // console.log(`Rndom number is - ${randomNumber}`)
            const time = Date.now();
            const chances = (difficultyLevel === 'Easy' ? 10 : (difficultyLevel === 'Medium' ? 5 : 3));
            checkNumber(randomNumber, difficultyLevel, chances, 0, time);
    });
}

function checkNumber(randomNumber, difficultyLevel, chances, attempts, time){
    if(chances === 0){
        console.log(`-------OOPSSS!!! THE CHANCES ARE OUT RESTART IT TO PLAY THE GAME-------`);
        console.log(`---------AGAIN???-------`);
        startOver();
        return;
    }
    read.question("Enter Your Guess -> ", (ans) =>{
            if(ans < randomNumber){
                console.log(`-------OOPSSS!!! THE EXPECTED NUMBER IS GREATER THAT YOUR INPUT--------`);
                checkNumber(randomNumber, difficultyLevel, chances - 1, attempts + 1, time);
            }else if(ans > randomNumber){
                console.log(`-------OOPSSS!!! THE EXPECTED NUMBER IS SMALLER THAT YOUR INPUT--------`);
                checkNumber(randomNumber, difficultyLevel, chances - 1, attempts + 1, time);
            }else{
                console.log(`-------CONGRATULATIONS! YOU GUESSED THE CORREECT NUMBER 
                    IN ${attempts + 1} ATTEMPTS.--------`);
                console.log(`AND THE TIME TAKEN TO GUESS THE NUMBER - ${(Date.now() - time) / 1000}`)
                startOver();
                // process.exit(1);
            }
        })
}
function startOver(){
        read.question(`--------ENTER 1 - TO CONTINUE THE GAME AGAIN
        \n--------ENTER 2 - TO QUIT => `, (choice) =>{
            if(choice === '1') {
                welcome();
            }
            else{
                read.close();
                process.exit(1);
            }
        })
}
welcome();