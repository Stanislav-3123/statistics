export const addNewBuyer = (title: string,
                            urlCompany: string,
                            idGroup: string,
                            idCompany: string,
                            idExtra: string,
                            tg: string,
                            description: string
) => {
    return fetch(`/api/buyer/`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            title: title,
            url_company: urlCompany,
            id_group: idGroup,
            id_company: idCompany,
            id_extra: idExtra,
            tg: tg,
            description: description,
            is_delete: false
        })
    })
}
export const editBuyer = (title: string,
                          urlCompany: string,
                          idGroup: string,
                          idCompany: string,
                          idExtra: string,
                          tg: string,
                          description: string,
                          buyerStatus: boolean,
                          buyerId: number
) => {
    return fetch(`/api/buyer/${buyerId}`, {
        method: "PUT",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            title: title,
            url_company: urlCompany,
            id_group: idGroup,
            id_company: idCompany,
            id_extra: idExtra,
            tg: tg,
            description: description,
            is_delete: buyerStatus
        })
    })
}

export const getAllBuyers = () => {
    return fetch(`/api/buyer/all`, {
        method: "GET",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/json',
        }
    })
}

export const getBuyer = (id: number) => {
    return fetch(`/api/buyer/${id}`, {
        method: "GET",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/json',
        }
    })
}