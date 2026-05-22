export const login = (username: string, password: string) => {
    return fetch(`/api/user/login`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({username: username, password: password})
        // body: JSON.stringify({username, password})
    });
}