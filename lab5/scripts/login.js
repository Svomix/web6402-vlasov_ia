const form = document.querySelector('.login__form');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    if (!isEmailValid || !isPasswordValid) return
    try {
        const response = await fetch('http://localhost:8000/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: form.elements.email.value,
                    password: form.elements.password.value,
                    rememberME: form.elements.remember_me.checked,
                })
            });
        if (!response.ok) {
            console.error(response.status);
            return
        }
        const result = await response.json();
        console.log('Ответ сервера:', result);
        window.location.href = 'chat.html';
    } catch (err) {
        console.error(err);
    }
})