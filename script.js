// 1. Масив з трьох чисел. Змінити значення другого елемента на 10
let numbers = [3, 5, 7];
numbers[1] = 10;
console.log("1:", numbers);

// 2. Масив із трьох рядків. Додати ще одну рядок
let strings = ["яблуко", "банан", "груша"];
strings.push("апельсин");
console.log("2:", strings);

// 3. Скрипт, який повертає суму всіх чисел в масиві
let arr = [2, 4, 6, 8, 10];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log("3: Сума =", sum);

// 4. Масив з 5-ти чисел. Вивести всі елементи за допомогою for
let nums = [1, 2, 3, 4, 5];
console.log("4:");
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}

// 5. Масив із 5-ти рядків. Вивести рядки, де більше 5 символів
let words = ["hello", "привіт", "JavaScript", "кіт", "програмування"];
console.log("5:");
for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

// 6. Масив з 10-ти чисел. Знайти максимальне значення
let tenNums = [12, 45, 7, 89, 23, 56, 99, 34, 67, 2];
let max = tenNums[0];
for (let i = 1; i < tenNums.length; i++) {
  if (tenNums[i] > max) {
    max = tenNums[i];
  }
}
console.log("6: Максимальне =", max);

// 7. Масив з 10-ти чисел. Знайти парні числа
let tenNumbers = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];
console.log("7: Парні числа:");
for (let i = 0; i < tenNumbers.length; i++) {
  if (tenNumbers[i] % 2 === 0) {
    console.log(tenNumbers[i]);
  }
}
