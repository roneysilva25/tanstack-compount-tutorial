import { useState } from "react";

interface data {
    initialValue?: string;
}

export function usePersonFormHook(data?: data) {
    const [firstName, setFirstName] = useState<string | undefined>(data?.initialValue);

    return {
        firstName,
        setFirstName,
    }
}