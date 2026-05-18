// Componente Filho: src/components/UserProfileCard.tsx
interface UserProfileCardProps {
    name: string;
    age: number;
    bio: string;
    avatarUrl: string;
    hobbies: string[];
    onSendMessage: (name: string) => void;
    isActive: boolean;
    onRegister: () => void;    // <-- ADICIONE ESSA LINHA NO CONTRATO
}

const UserProfileCard = (props: UserProfileCardProps) => {
    // Acessando props via objeto 'props'
    return (
        <div style={{ border: '1px solid #ccc', padding: '16px', margin: '16px', opacity: props.isActive ? 1 : 0.5 }}>
            <img src={props.avatarUrl} alt={`Avatar de ${props.name}`} style={{ width: '100px', borderRadius: '50%' }} />
            <h2>{props.name} ({props.age} anos)</h2>
            <p>{props.bio}</p>
            <h3>Hobbies:</h3>
            <ul>
                {props.hobbies.map((hobby, index) => (
                    <li key={index}>{hobby}</li>
                ))}
            </ul>
            {/* Botão Enviar Mensagem (Estilizado) */}
            <button
                onClick={() => props.onSendMessage(props.name)}
                style={{
                    backgroundColor: '#1D265A', // Azul escuro
                    color: '#FFFFFF',           // Texto branco
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}
            >
                Enviar Mensagem
            </button>

            {/* Botão Cadastrar Sistema (Estilizado + Espaçamento) */}
            <button
                onClick={props.onRegister}
                style={{
                    marginLeft: '12px',         // <--- Aqui está o segredo para separar os dois!
                    backgroundColor: '#17C259', // Verde sucesso
                    color: '#FFFFFF',           // Texto branco
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}
            >
                Salvar
            </button>


        </div>
    );
};

export default UserProfileCard;