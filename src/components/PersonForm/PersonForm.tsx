interface Person {
    firstName?: string;
    lastName?: string;
    profession?: string;
}

interface PersonFormProps extends Person {
    data?: Person;
    onChangeData?: (data: Person) => void;
    onSubmit?: () => void;
}

export function PersonForm({
    data,
    onSubmit = () => {},
    onChangeData = () => {},
}: PersonFormProps) {
    return <>
        <input 
            name="firstName" 
            onChange={(e) => onChangeData({ firstName: e.target.value })} 
            placeholder="Nome"
            value={data?.firstName}
        />
        <button onClick={onSubmit}>Enviar</button>
    </>
}