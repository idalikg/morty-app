import { useState, useEffect, type Dispatch } from 'react';
import { CardList } from '../components/CardList';
import type { Character, Pagination } from "../types";
import { Popup } from '../components/Popup';
// import { GetCharacters } from '../data/get-characters';

type GalleryProps = {
    characters: Character[],
    setCharacters: Dispatch<React.SetStateAction<Character[]>>,
    openModal: (character: Character) => void,
    favoriteAdded: (char: Character) => void,
    favorites: Character[],
    endpoint: string,
    setEndPoint: Dispatch<React.SetStateAction<string>>,
    paginate: Pagination,
    setPaginate: Dispatch<any>,
    actualPage: number,
    setActualPage: Dispatch<React.SetStateAction<number>>,
    totalPages: number,
    setTotalPages: Dispatch<React.SetStateAction<number>>
}

export const Gallery = ({ characters, setCharacters, favoriteAdded, favorites, openModal, endpoint, setEndPoint, paginate, setPaginate, actualPage, setActualPage, totalPages, setTotalPages }: GalleryProps) => {
    // Character
    const [cardInfo, setCardInfo] = useState<Character | null>(null);

    useEffect(() => {
        if (!endpoint) return;

        fetch(endpoint)
            .then((response) => response.json())
            .then((data) => {
                if (data.results) {
                    setCharacters(data.results);
                    setPaginate(data.info);
                    setTotalPages(data.info?.pages || 1);
                }
            })
            .catch((error) => console.error('Error al obtener datos:', error));
    }, [endpoint]);

    const setRangePages = () => {
        const range = [];
        const initRange = Math.max(1, actualPage - 1);
        const finalRange = Math.min(totalPages, actualPage + 2);

        for (let i = initRange; i <= finalRange; i++) {
            range.push(i);
        }

        return range;
    };

    const handleNavigation = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setActualPage(newPage);
            setEndPoint(`https://rickandmortyapi.com/api/character/?page=${newPage}`);
        }
    };

    return (
        <>
            <ul className="listInfo">
                {characters.map((char) => {
                    const isFav = favorites.some((fav) => fav.id === char.id);

                    return (
                        <CardList key={char.id} character={{ ...char, isFavorite: isFav }} handleFavorites={favoriteAdded} openModal={openModal} />
                    );
                })}
            </ul>

            <div className="pagination">
                <button className="btn btn-prev" onClick={() => { (!paginate.prev) ? setEndPoint(`https://rickandmortyapi.com/api/character/`) : handleNavigation(actualPage - 1) }} disabled={!paginate.prev}>◄</button>
                {setRangePages().map((num) => (
                    <button
                        className="btn btn-dot"
                        key={num}
                        onClick={() => { (endpoint === 'https://rickandmortyapi.com/api/character/page=1') ? setEndPoint(`https://rickandmortyapi.com/api/character/`) : handleNavigation(num) }}
                        style={{
                            fontWeight: num === actualPage ? 'bold' : 'normal',
                            backgroundColor: num === actualPage ? '#00b5cc' : '#f0f0f0',
                            color: num === actualPage ? '#fff' : '#000',
                        }}
                    >
                        {num}
                    </button>
                ))}


                <button className="btn btn-next" onClick={() => handleNavigation(actualPage + 1)} disabled={!paginate.next}>►</button>
            </div>

            <Popup characterInfo={cardInfo} setCharacterInfo={setCardInfo} />
        </>
    )
}