const numbers = [1, 2, 3, 4, 5];

const doubleNumbers = numbers
    .map(number => 'Number ' + number * 2);
console.log(doubleNumbers);

const doubleNumber2 = [];

numbers.forEach(number => {
    doubleNumber2.push(number*2)
})

console.log(doubleNumber2);

const companies = [
    { name: 'Company One', category: 'Finance', start: 1981, end: 2004, },
    { name: 'Company Two', category: 'Retail', start: 1992, end: 2008, },
    { name: 'Company Three', category: 'Auto', start: 1999, end: 2007, },
    { name: 'Company Four', category: 'Retail', start: 1989, end: 2010, },
    { name: 'Company Five', category: 'Technology', start: 2009, end: 2014, },
    { name: 'Company Six', category: 'Finance', start: 1987, end: 2010, },
    { name: 'Company Seven', category: 'Auto', start: 1986, end: 1996, },
    { name: 'Company Eight', category: 'Technology', start: 2011, end: 2016, },
    { name: 'Company Nine', category: 'Retail', start: 1981, end: 1989, },
]

// Create an array of company namew
const companyNames = companies
    .map(company => company.name);
console.log(companyNames);

// Create an array of company names and categories
const companyInfo = companies.map(company => ({
    name: company.name,
    category: company.category
}))

console.log(companyInfo);

// Create an array of object of the name and length of each company in years
const companyYears = companies.map(company=> ({
    name: company.name,
    length: company.end - company.start
}))
console.log(companyYears);

// Chain map methods
const squareAndDouble = numbers
    .map(number => Math.sqrt(number))
    .map(sqrt => sqrt * 2);

console.log(squareAndDouble);

// Longer version
const squareAndDouble2 = numbers
    .map(function (number) {
        return Math.sqrt(number)
    })
    .map(function(sqrt){
        return sqrt * 2;
    })
    .map(function (sqrtDouble){
        return sqrtDouble * 3
    })

console.log(squareAndDouble2);

const newNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Chaining different methods
const evenDouble = newNumbers
    .filter(number => number % 2 === 0)
    .map(even => even * 2)

console.log(evenDouble);
