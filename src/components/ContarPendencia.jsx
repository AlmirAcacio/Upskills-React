import { IoIosAlert } from "react-icons/io";
import './ContarPendencia.css';

export default function ContarPendencia({alunos}) {
    const totalPendencia = alunos.reduce((total, aluno) => {
        return aluno.pendencia ? total + 1 : total 
    }, 0)

    return(
        <>
        <div className = "total-pendencia">
        <h2>
            <IoIosAlert/>
            Total de Pendências:
        </h2>
        <p>{totalPendencia}</p>
        </div>
        </>
    )
}