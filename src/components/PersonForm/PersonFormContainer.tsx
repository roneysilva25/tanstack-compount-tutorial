import { usePersonFormHook } from "../../hooks/usePersonFormHook";
import { registerPerson } from "../../services/PersonAPI";
import { PersonForm } from "./PersonForm";

export function PersonFormContainer() {
    const { firstName, setFirstName } = usePersonFormHook();

    return (
        <PersonForm 
            data={{ firstName }} 
            onChangeData={({ firstName }) => setFirstName(firstName)}
            onSubmit={() => registerPerson({ firstName: firstName || "" })}
        />
    )
}