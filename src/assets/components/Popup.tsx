import { type Dispatch, type SetStateAction} from 'react';

import type { Character } from "../types"

type popupProps = {
    characterInfo: Character | null,
    setCharacterInfo: Dispatch<SetStateAction<Character | null>>
}
export function Popup({ characterInfo, setCharacterInfo } : popupProps) {
    return(
        <>
            <div className="modal">
                {characterInfo && (
                    <div className="modal-overlay" onClick={() => setCharacterInfo(null)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <button className="close-btn" onClick={() => setCharacterInfo(null)}>
                                <p className="text">CERRAR</p>
                                <p className="icon">X</p>
                            </button>
                            <div className="infoChar">
                                <div className="infoChar-image">
                                    <img className="img" src={characterInfo.image} alt={characterInfo.name} />
                                </div>
                                <h2 className="infoChar-name">{characterInfo.name}</h2>
                                <div className="infoChar-attributes">
                                    <p className="attribute"><span className="bold">Estado: </span>{characterInfo.status}</p>
                                    <p className="attribute"><span className="bold">Género: </span>{characterInfo.gender}</p>
                                    <p className="attribute"><span className="bold">Especie: </span>{characterInfo.species}</p>
                                    <p className="attribute"><span className="bold">Origen: </span>{characterInfo.origin.name}</p>
                                    <p className="attribute"><span className="bold">Ubicación: </span>{characterInfo.location.name}</p>
                                </div>

                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
} 