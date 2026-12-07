function getEmailError(email) {
    const cleanEmail = email.trim();
    if (!cleanEmail) return 'Введите email';
    if (cleanEmail.includes(' ')) return 'Email не должен содержать пробелы';
    const parts = cleanEmail.split('@');
    if (parts.length !== 2) return 'Email должен содержать один символ @';
    const [localPart, domainPart] = parts;
    if (!localPart || !domainPart) return 'Заполните имя и домен (например, user@mail.ru)';
    const dotIndex = domainPart.indexOf('.');
    if (dotIndex <= 0 || dotIndex === domainPart.length - 1) {
        return 'В домене должна быть точка (например, mail.ru)';
    }
    const domainZone = domainPart.split('.').pop();
    if (domainZone.length < 2) {
        return 'Доменная зона должна быть не короче 2 символов (.ru, .com)';
    }
    return '';
}

function getValidPassword(password) {
    if (password.length < 4) return "Пароль должен содержать не менее 4 символов"
    if (password.includes(' ')) return "Пароль не должен содержать пробелов"
    return ''
}

const emailHint = document.querySelector('.email__hint');
const loginEmail = document.querySelector('.email__input');
const loginPassword = document.querySelector('.password__input');
const passwordHint = document.querySelector('.password__hint')


function validatePassword() {
    const passwordError = getValidPassword(loginPassword.value);
    passwordHint.textContent = passwordError;
    if (passwordError) {
        loginPassword.classList.add('login__input--error');
        return false
    }
    loginPassword.classList.remove('login__input--error');
    return true;
}

function validateEmail() {
    const emailError = getEmailError(loginEmail.value);
    emailHint.textContent = emailError;
    if (emailError) {
        loginEmail.classList.add('login__input--error');
        return false
    }
    loginEmail.classList.remove('login__input--error');
    return true;
}

loginEmail.addEventListener('input', validateEmail);
loginPassword.addEventListener('input', validatePassword);