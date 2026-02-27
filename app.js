// const Names = [];

// const Input = document.getElementById('inputArray');
// const Form = document.getElementById('nameForm');
// const Output = document.getElementById('output');

// const storedNames = JSON.parse(localStorage.getItem('names'));
// if (storedNames) {
//     Names.push(...storedNames);
//     renderNames();
// }

// Form.addEventListener('submit', function (e) {
//     e.preventDefault();

//     const value = Input.value.trim();
//     if (value === '') return;

//     Names.push(value);

//     localStorage.setItem('names', JSON.stringify(Names));


//     renderNames();   // update UI

//     Input.value = '';
// });

// function renderNames() {
//     Output.innerHTML = ''; // clear old content

//     Names.forEach(function(name) {
//         const h1 = document.createElement('h1');
//         h1.textContent = name;
//         Output.appendChild(h1);
//     });
// }