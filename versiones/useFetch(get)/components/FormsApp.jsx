
// Cuando importo de bootstrap al no ser HTML tengo que revisar lo siguiente:
//1) que todas las etiquetas esten cerradas
//2) que todos los for se conviertan en htmlFor
//3) que todos los class se conviertan en className

import { useForm } from "../hooks/useForm"

// PARA AGREGAR NUEVOS CAMPOS 
// 1) Creo una variable y la agrego en el formStatel (linea 25)
// 2) opcional valor inicial en useState
// 3) agrego el componente en el return con las conversiones necesarias



export const FormsApp = () => {

    const initialForm = {
        username: '',
        nickname: '',
        email: '',
        password: ''
    }

    const { username,nickname, email, password, onInputChange } = useForm(initialForm)


    const handleSubmit = (event) => {
        event.preventDefault(),
            console.log(username,nickname, email, password)

    }

    return (
        <>
            <h4>Soy un Form</h4>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">UserName</label>
                    <input
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                        value={username}
                        onChange={onInputChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="nickname" className="form-label">NickName</label>
                    <input
                        type="text"
                        className="form-control"
                        id="nickname"
                        name="nickname"
                        value={nickname}
                        onChange={onInputChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={email}
                        onChange={onInputChange}
                    />

                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={password}
                        onChange={onInputChange}
                    />
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </>
    )
}
