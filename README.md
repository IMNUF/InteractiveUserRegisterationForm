## REFLECTION 

####  How did event.preventDefault() help in handling form submission?
We learnt in class that by default, submitting a form makes the browser reload the page and send the data somewhere. If this happens, it wipes out error and success message before the user can read them. Calling event.preventDefault() at the top of my submit listener stops the default action deferring to JavaScript to control what happens next. This will check every field, show errors, focus the first bad field, and show "Registration successful!" without the page refreshing.


#### What is the difference between HTML5 validation attributes and JavaScript-based validation? Why use both?
HTML5 attributes like required, minlength, type="email" and pattern are the first form of security. JavaScript adds extra security, reads input.validity to see which rule failed, writes customized messages, and handles things HTML is not capable of doing, such as comparing Confirm Password to Password amongst others. JavaScript enables the interaction making it responsive/intuitive from the user end, with features such as custom messages, real-time feedback, and focus on the first error. Also, I added novalidate to the form in HTML so the browser's default so the browser can do without its built-in pop-ups. 

#### How I use localStorage, and what are its limits for sensitive data?
When the form is valid, I save only the username with localStorage.setItem('username', ...). When the page loads, it gets retrieve with getItem and inserted into the username field, hence pre-filling occurs after a refresh. Thanks to research/findings, I was able to wrap both calls in try/catch so the form still works if storage is blocked or full. We learnt in class that  localStorage is not safe for sensitive data because It is stored as plain text, with no encryption and anyone using the same browser can read it in DevTools.


#### challenges I faced with real-time validation, and how I solved it
One of many challenges was the Confirm Password. At first, if I typed a matching confirmation and then changed the password, the "Passwords do not match" message didn't appear, because only the confirm field was being checked. This was made possible by the setCustomValidity('Passwords do not match.') so the mismatch shows up in validity.customError like any other rule. I also ensured that the password field's input listener re-run the confirm check whenever the confirm field already has text.
Another instance is when I had to ensure that the email field is filled correctly that resulted into looking up and adding a regEx pattern to the email input in the HTML.  At some point, I was confused when my username entry showed retainer before I typed anything. It turned out to be a value saved in localStorage from an earlier test, so the pre-fill was working correctly.

#### How did I make custom error messages user-friendly and show at the right times?
With regard to error messages,  I ensured that each one was descriptive enough to help the user e.g "Password needs an uppercase letter, a lowercase letter, and a number.”,  each rule also had its own separate message and the email error message includes an example (name@example.com). While typing, the input listener validates the field that is being worked on, so feedback is immediate and only about that concerned field. 
Upon submission  all four fields are checked at once, so every error shows together and focus jumps to the first invalid one. 
Upon Validity, a particular field error message is cleared. I also got a suggestion from researching on the internet that my form will be more accessible if each input is linked to its error with aria-describedby and aria-live="polite", so screen readers announce the messages when they appear.

Overall, I am gaining more understanding of the syntaxes and logic in JavaScript. while Sometimes I confuse the order of logic, blank out on the syntax and/or method to execute, I typically  understand what to do and how to go about it on an abstract level.  I will continue to practice/read/research to get familiar with the concepts.