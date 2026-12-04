// 1
function notSubsetArray(arr1: number[], arr2: number[]) : boolean {
    for (let i = 0; i < arr1.length; i++) {
        if (!arr2.includes(arr1[i])) {
            return true;
        }
    }
    return false;
}

console.log(notSubsetArray([-1,-2], [ 1, 2, 3, 4]))

// 2
function Roll(dice1: number, dice2: number) {
    if (dice1 == dice2) {
        return 'Jackpot';
    } else if (dice1 + dice2 >= 7) {
        return 'High';
    } else {
        return "Low"
    }
}

console.log(Roll(1,1))
console.log(Roll(3,2))
console.log(Roll(6,5))

// 3
function stringVowelToUpperCase(word: String) {
    let result = "";
    for (let i = 0; i < word.length; i++) {
        if (
            word[i] == 'a' || word[i] == 'e' || word[i] == 'i' || word[i] == 'o' || word[i] == 'u' ||
            word[i] == 'A' || word[i] == 'E' || word[i] == 'I' || word[i] == 'O' || word[i] == 'U'
        ) {
            result += word[i].toUpperCase();
        } else {
            result += word[i].toLowerCase();
        }
    }
    return result;
}

console.log(stringVowelToUpperCase('Hello World'));


// 4
function mostNumberInArray(arr: number[]) {
    let maxCount = 0;
    let answer = 0;
    let tie = false;

    for (let i = 1; i <= 5; i++) {
        let count = 0;

        for (let j = 0; j < arr.length; j++) {
            if (arr[j] == i) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            answer = i;
            tie = false;
        } else if (count == maxCount && count != 0) {
            tie = true;
        }
    }

    if (tie) {
        return "None";
    }

    return answer;
}

console.log(mostNumberInArray([1, 2, 2, 3, 4, 2]));
console.log(mostNumberInArray([1, 2, 3, 4, 5 ]));

