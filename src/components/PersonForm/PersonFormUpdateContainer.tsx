import { usePersonFormHook } from "../../hooks/usePersonFormHook";
import { updatePerson } from "../../services/PersonAPI";
import { PersonForm } from "./PersonForm";
import { useLoadPersonHook } from "../../hooks/useLoadPersonHook";

interface PersonFormUpdateContainerProps {
    personId: string;
}

export function PersonFormUpdateContainer({ personId }: PersonFormUpdateContainerProps) {
    const { firstName, setFirstName } = usePersonFormHook();

    useLoadPersonHook({ 
        personId, 
        onLoaded: (data) => setFirstName(data.firstName) 
    });

    return (
        <PersonForm 
            data={{ firstName }} 
            onChangeData={({ firstName }) => setFirstName(firstName)}
            onSubmit={() => updatePerson({ firstName: firstName || "" })}
        />
    )
}