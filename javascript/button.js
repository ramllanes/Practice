function buttonClick() {

    const button = document.getElementById('btn')
    const Calculator = document.getElementById('Calculator-Division')

    button.addEventListener('click', () => {

        Calculator.style.display = 'block';
        button.style.display = 'none';
    })
}

buttonClick();


function EmployeeList() {

    const ListOfEmployee = document.getElementById('List')

    ListOfEmployee.addEventListener('click', () => {
        window.location.href = "table.php";
    })
}


EmployeeList();



function SideBar() {

    const Side = document.getElementById('AsideBar')

    Side.addEventListener('click', () => {
        window.location.href = "SideBar.html";
    })
}

SideBar();