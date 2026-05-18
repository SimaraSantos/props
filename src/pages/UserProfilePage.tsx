// Componente Pai: src/pages/UserProfilePage.tsx
import UserProfileCard from '../components/UserProfileCard.tsx';

const UserProfilePage = () => {
    const userData = {
        name: 'Alice Wonderland',
        age: 30,
        bio: 'Curiouser and curiouser!',
        avatarUrl: 'https://i.pinimg.com/474x/c5/25/1f/c5251f720f6f092d76771ccb7316aee3.jpg',
        hobbies: ['Leitura', 'Exploração', 'Chá da tarde'],
    };

    const handleSendMessage = (userName: string) => {
        alert(`Enviando mensagem para ${userName}...`);
    };

    // CRIAMOS A NOVA AÇÃO DE CADASTRO AQUI
    const handleRegister = () => {
        alert(`Usuário ${userData.name} cadastrado com sucesso no sistema!`);
    };


    return (
        <div>
            <h1>Perfil do Usuário</h1>
            <UserProfileCard
                name={userData.name}
                age={userData.age}
                bio={userData.bio}
                avatarUrl={userData.avatarUrl}
                hobbies={userData.hobbies}
                onSendMessage={handleSendMessage}
                onRegister={handleRegister}    // 2. PASSAMOS A AÇÃO PARA O FILHO AQUI
                isActive={true}
            />
        </div>
    );
};

export default UserProfilePage;