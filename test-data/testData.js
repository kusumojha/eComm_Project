
// module.exports = {

//     validUser: {
//         email: process.env.DEMO_EMAIL,
//         password: process.env.DEMO_PASSWORD
//     }

// };

//When hardcoded values are used for testing
// module.exports = {

//     validUser: {
//         email: process.env.DEMO_EMAIL,
//         password: process.env.DEMO_PASSWORD
//     },

//     registrationUser: {
//         gender: 'Female',
//         firstName: 'Kusum',
//         lastName: 'Ojha',
//         email: `kusum${Date.now()}@yopmail.com`,
//         password: process.env.REGISTRATION_PASSWORD || 'Test@123'
//     }

// };

//Test data using fakerjs


const { faker } = require('@faker-js/faker');

// Generate random user data
const registrationUser = {

   // gender: 'Female',
   gender: faker.person.gender(),

    firstName: faker.person.firstName(),

    lastName: faker.person.lastName(),

    email: `test${faker.string.alphanumeric(10).toLowerCase()}@yopmail.com`,

    password: `Test@${faker.string.alphanumeric(8)}`

};

module.exports = {

    registrationUser

};



