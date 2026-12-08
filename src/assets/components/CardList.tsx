import type { Character } from "../types";

type cardProps = {
    character: Character,
    handleFavorites: (character: Character) => void;
    openModal: (character: Character) => void;
}

export function CardList({ character, handleFavorites, openModal }: cardProps) {
    const fillHeart = character.isFavorite ? '#FF0000' : '#FFFFFF';
    const strokeHeart = character.isFavorite ? '#FF0000' : '#000';
    
    return(
        <>
            <li className="card" key={character.id}>
                <div className="card-image" onClick={() => openModal(character)}>
                    <img src={character.image} alt={character.name} className="img"/>
                </div>
                <div className="card-info">
                    <p className="name">{character.name}</p>
                    <div className="icon" onClick={() => handleFavorites(character)}>
                        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" 
                            fill={ fillHeart }
                            stroke={ strokeHeart } stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </div>
                </div>
            </li>
        </>
    )
}