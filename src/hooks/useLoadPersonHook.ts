import { useEffect, useState } from "react";
import { fetchPerson } from "../services/PersonAPI";

interface Person {
    firstName: string;
}

interface data {
    personId: string;
    onLoaded?: (personData: Person) => void;
}

export function useLoadPersonHook({
    personId,
    onLoaded = () => {},
}: data) {
    const [person, setPerson] = useState();

    useEffect(() => {
        fetchPerson({ id: personId })
        .then((value) => {
            //@ts-ignore
            setPerson(value.firstName)
            //@ts-ignore
            onLoaded({ firstName: value.firstName })
        });
    }, [personId])

    return {
        person,
    };
}