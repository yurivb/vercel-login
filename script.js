document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Validação básica
        if (!username || !password) {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        // Simulação de login
        console.log('Tentativa de login:', { username, password });
        
        // Aqui você faria uma requisição para o backend
        // Por enquanto, vamos apenas simular um login bem-sucedido
        simulateLogin(username, password);
    });
    
    function simulateLogin(username, password) {
        // Mostrar loading
        const button = loginForm.querySelector('.login-btn');
        const originalText = button.textContent;
        button.textContent = 'Entrando...';
        button.disabled = true;
        
        // Simular delay de rede
        setTimeout(() => {
            // Credenciais fixas para demonstração
            if (username === 'admin' && password === '123456') {
                alert('Login realizado com sucesso!');
                // Redirecionaria para dashboard em caso real
                // window.location.href = '/dashboard';
            } else {
                alert('Usuário ou senha incorretos!');
            }
            
            // Restaurar botão
            button.textContent = originalText;
            button.disabled = false;
            
            // Limpar formulário
            loginForm.reset();
        }, 1500);
    }
    
    // Efeitos visuais nos inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});