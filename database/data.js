const questions = [
  {
    id: 1,
    question: "What is the purpose of the 'useEffect' hook in React?",
    options: [
      "To handle form submissions only.",
      "To perform side effects (like data fetching, subscriptions, or manually changing the DOM) in functional components.",
      "To manage local state exclusively.",
      "To optimize component rendering speed.",
    ],
  },
  {
    id: 2,
    question:
      "Which HTTP status code indicates a successful request with no content to return?",
    options: ["200 OK", "201 Created", "204 No Content", "404 Not Found"],
  },
  {
    id: 3,
    question: "In JavaScript, what is the difference between '==' and '==='?",
    options: [
      "'==' checks only value, while '===' checks both value and type.",
      "'==' checks both value and type, while '===' checks only value.",
      "There is no difference; they are interchangeable.",
      "'==' is used for assignment, '===' is used for comparison.",
    ],
  },
  {
    id: 4,
    question: "What does the term 'CSS Box Model' refer to?",
    options: [
      "The layout engine used by all browsers.",
      "A set of properties defining how HTML elements are laid out, including content, padding, border, and margin.",
      "A method for structuring flexbox layouts.",
      "A component library for styling.",
    ],
  },
  {
    id: 5,
    question: "What is 'Virtual DOM' in the context of React?",
    options: [
      "The actual DOM tree that the browser renders.",
      "A copy of the original HTML file.",
      "An in-memory representation of the real DOM elements. React uses it to efficiently update the UI.",
      "A server-side rendering technique.",
    ],
  },
  {
    id: 6,
    question: "How do you prevent 'layout shift' in CSS?",
    options: [
      "By using only 'float' properties.",
      "By explicitly reserving space for content that loads later (e.g., images, ads) using dimensions or `aspect-ratio`.",
      "By disabling JavaScript entirely.",
      "By setting all element positions to 'fixed'.",
    ],
  },
  {
    id: 7,
    question: "What is the primary benefit of using web components?",
    options: [
      "They are mandatory for all modern websites.",
      "They allow for the creation of reusable, encapsulated custom HTML elements.",
      "They are a complete replacement for React and Vue.",
      "They only work in legacy browsers.",
    ],
  },
  {
    id: 8,
    question:
      "Which of the following is a key feature of Promises in JavaScript?",
    options: [
      "They are synchronous and block the main thread.",
      "They are used to handle and manage asynchronous operations, providing a way to handle success and failure.",
      "They replace the need for the `var` keyword.",
      "They are a type of built-in array.",
    ],
  },
  {
    id: 9,
    question:
      "What is 'Debouncing' in the context of performance optimization?",
    options: [
      "A technique to ensure a function is only called once per specified time period, especially useful for expensive event handlers like window resizing or search input.",
      "A way to load images only when they enter the viewport.",
      "A method for compressing CSS files.",
      "A process of converting synchronous code to asynchronous code.",
    ],
  },
  {
    id: 10,
    question:
      "What method is used to add a new element at the beginning of a JavaScript array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
  },
];

const answers = [1, 2, 0, 1, 2, 1, 1, 1, 0, 3];

module.exports = { questions, answers };