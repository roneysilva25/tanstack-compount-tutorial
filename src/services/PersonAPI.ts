interface PersonData {
    firstName: string;
}

interface FetchPersonData {
    id: string;
}

export function registerPerson({
    firstName,
}: PersonData) {
    return fetch("https://myapi.com.br/people", {
        method: "POST",
        body: JSON.stringify({
            firstName,
        }),
    });
}

export function fetchPerson({
    id,
}: FetchPersonData) {
    return fetch(`https://myapi.com.br/people/${id}`);
}

export function updatePerson({
    firstName,
}: PersonData) {
    return fetch("https://myapi.com.br/people", {
        method: "PUT",
        body: JSON.stringify({
            firstName,
        }),
    });
}