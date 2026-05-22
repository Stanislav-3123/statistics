import {useState} from 'react';
import './buyer.css'
import {addNewBuyer} from "../../api/buyer.ts";

export const Buyer = () => {
    const [title, setTitle] = useState('')
    const [urlCompany, setUrlCompany] = useState('')
    const [idGroup, setIdGroup] = useState('')
    const [idCompany, setIdCompany] = useState('')
    const [idExtra, setIdExtra] = useState('')
    const [tg, setTg] = useState('')
    const [description, setDescription] = useState('')

    const handleAddBuyer = async (e) => {
        e.preventDefault();
        try {
            const response = addNewBuyer(title, urlCompany, idGroup, idCompany, idExtra, tg, description)
            if ((await response).ok) {
                alert(`Баер ${title} успешно добавлен`)
                setTitle("")
                setUrlCompany("")
                setIdGroup("")
                setIdCompany("")
                setIdExtra("")
                setTg("")
                setDescription("")
            }
        } catch (error) {
            console.error("error:", error);
            alert("Что-ото пошло не так")
        } finally {

        }
    }

    return (
        <div className="flow-page">
            <form onSubmit={handleAddBuyer}>
                <h2>Создать баера</h2>
                <div className="form-group">
                    <h3>Баер:</h3>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>Url компании:</h3>
                    <input
                        type="text"
                        value={urlCompany}
                        onChange={(e) => setUrlCompany(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>id group:</h3>
                    <input
                        type="text"
                        value={idGroup}
                        onChange={(e) => setIdGroup(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>id company:</h3>
                    <input
                        type="text"
                        value={idCompany}
                        onChange={(e) => setIdCompany(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>id extra:</h3>
                    <input
                        type="text"
                        value={idExtra}
                        onChange={(e) => setIdExtra(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>tg:</h3>
                    <input
                        type="text"
                        value={tg}
                        onChange={(e) => setTg(e.target.value)}/>
                </div>
                <div className="form-group">
                    <h3>описание:</h3>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}/>
                </div>
                <button type="submit">Создать баера</button>
            </form>
        </div>
    );
};
