document.addEventListener('DOMContentLoaded', () => {
    const apiURL = 'https://dummyjson.com/users';
    const usersGrid = document.getElementById('usersGrid');
    const userForm = document.getElementById('userForm');

    // 1. Carregar dados da API
    fetch(apiURL + '?limit=6')
        .then(res => res.json())
        .then(data => data.users.forEach(renderUserCard));

    // 2. Renderizar Card (COM A LÓGICA DO AVATAR PEDIDA)
    function renderUserCard(user) {
        // Lógica: Se o usuário digitou uma URL, usa ela.
        // Se não, usa o código do DiceBear que você pediu.
        
        let finalImage;

        if (user.image && user.image.trim() !== "") {
            finalImage = user.image;
        } else {
            // AQUI ESTÁ O CÓDIGO SOLICITADO
            // Gera um avatar baseado nas letras do nome e sobrenome
            const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.firstName + user.lastName}`;
            finalImage = avatarUrl;
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${finalImage}" alt="${user.firstName}">
            <div class="card-content">
                <h3>${user.firstName} ${user.lastName}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Idade:</strong> ${user.age} anos</p>
            </div>
            <div class="card-actions">
                <button class="btn-delete">Remover</button>
            </div>
        `;

        card.querySelector('.btn-delete').addEventListener('click', () => {
            if(confirm('Remover usuário?')) card.remove();
        });

        usersGrid.prepend(card);
    }

    // 3. Validação e Submit
    userForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const age = Number(document.getElementById('age').value);
        const image = document.getElementById('image').value.trim();

        // Validações
        if(firstName.length < 3 || firstName.length > 50) return alert("Nome deve ter entre 3 e 50 letras.");
        if(lastName.length < 3 || lastName.length > 50) return alert("Sobrenome deve ter entre 3 e 50 letras.");
        if(age <= 0 || age >= 120) return alert("Idade inválida.");
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) return alert("Email inválido.");

        // Cria objeto e renderiza
        renderUserCard({ firstName, lastName, email, age, image });
        userForm.reset();
    });
});