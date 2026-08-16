# RPN Calculator API

A Reverse Polish Notation (RPN) calculator developed as part of a Computer Science programming project at Dublin City University.

## Overview

The project involved developing a calculator that uses a stack to store numerical values and perform arithmetic operations.

The application provides an API which allows users to add values to the stack, view and remove values, and perform arithmetic operations including addition, subtraction, multiplication and division.

## Features

- Add numerical values to the calculator stack
- View the number of values currently stored
- View or remove the value at the top of the stack
- Perform addition, subtraction, multiplication and division
- Handle invalid requests and insufficient values on the stack
- Automated testing
- Docker configuration for running the application

## Technologies Used

- JavaScript
- Node.js
- Express
- Docker
- Git

## How It Works

The calculator uses a stack-based approach.

For example, if the stack contains:

`674, 20, 5`

An addition operation removes the top two values and adds them together:

`674, 25`

The result is then placed back onto the stack.

Similarly, subtraction, multiplication and division use the two values at the top of the stack.

## API Endpoints

| Endpoint | Description |
|---|---|
| `POST /push` | Adds values to the stack |
| `GET /length` | Returns the number of values on the stack |
| `GET /peek` | Returns the value at the top of the stack |
| `GET /pop` | Removes and returns the value at the top of the stack |
| `GET /add` | Adds the top two values |
| `GET /subtract` | Subtracts the top value from the value below it |
| `GET /multiply` | Multiplies the top two values |
| `GET /divide` | Divides the value below the top value by the top value |

## Testing

The project includes automated tests for the calculator functionality.

