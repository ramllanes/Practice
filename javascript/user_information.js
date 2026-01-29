function RegisterForm() {

    const btnReg = document.getElementById('register-button')
    const RegForm = document.getElementById('Information-Form')
    const tbl = document.getElementById('Table')

    btnReg.addEventListener('click', () => {

        RegForm.style.display='block';
        tbl.style.display='none';
    })
}

RegisterForm();


function update() {

    const RegForm = document.getElementById('Information-Form');
    const updt = document.querySelectorAll('.update');

    updt.forEach(button => {
        button.addEventListener('click', () => {
            RegForm.style.display ='block';
        });
    });

}

update();