import { useState } from 'react'
import { Search } from './assets/components/Search';;
import { CardList } from './assets/components/CardList';
import { Popup } from './assets/components/Popup';
import './App.css'
import './styles/css/index.css'
import type { Character, Pagination } from "./assets/types/index";
import { Gallery } from './assets/components/Gallery';

function App() {
    // Character
    const [characters, setCharacters] = useState<Character[]>([]);
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
    const [favorites, setFavorites] = useState<Character[]>([]);
    const [endpoint, setEndpoint] = useState('https://rickandmortyapi.com' + '/api/character');

    // Pagination
    const [paginate, setPaginate] = useState<Pagination>({});
    const [actualPage, setActualPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const handleOpenModal = (character: Character) => {
        setSelectedCharacter(character);
    };

    const handleToggleFavorite = (character: Character) => {
        setFavorites((prevFavorites) => {
            const alreadyExists = prevFavorites.some((fav) => fav.id === character.id);

            if(alreadyExists) {
                return prevFavorites.filter((fav) => fav.id !== character.id);
            } else {
                const updateCharacter: Character = { ...character, isFavorite: true}
                return [...prevFavorites, updateCharacter];
            }
        });
    };

    const handleRemoveFavorite = (character: Character) => {
        setFavorites((prevFavorites) => {
            return prevFavorites.filter((fav) => fav.id !== character.id);
        })
    }
    
    const getCharactersByName = async (query: string) => {
        const queryToSearch = query.trim();

        if (!queryToSearch) return;

        fetch(`https://rickandmortyapi.com/api/character/?name=${query}`)
            .then((response) => response.json())
            .then((data) => {
                if (data.results) {
                    setCharacters(data.results);
                    setPaginate(data.info);
                    setTotalPages(data.info?.pages || 1);
                }
            })
            .catch((error) => console.error('Error al obtener datos:', error));
    }

    return (
        <>
            <header className='mortyApp-header'>
                <h1 className="title">Wubba lubba dub dub!</h1>
                <h2 className="subtitle">Base de datos de personajes de Rick y Morty</h2>
            </header>

            <Search placeholder='Buscar...' text='Buscar' querySearch={getCharactersByName}/>

            <main className="mortyApp-gallery">
                <Gallery characters={characters} setCharacters={setCharacters} favoriteAdded={handleToggleFavorite} favorites={favorites} openModal={handleOpenModal} endpoint={endpoint} setEndPoint={setEndpoint} paginate={paginate} setPaginate={setPaginate} actualPage={actualPage} setActualPage={setActualPage} totalPages={totalPages} setTotalPages={setTotalPages}/>
                {/* <GetCharacters favoriteAdded={handleToggleFavorite} favorites={favorites} openModal={handleOpenModal} /> */}
            </main>

            {favorites.length > 0 && (
                <section className="mortyApp-favorites">
                    LISTA DE FAVORITOS
                    <ul className="listInfo">
                        {favorites.map((fav) => (
                            <CardList key={fav.id} character={fav} handleFavorites={handleRemoveFavorite} openModal={handleOpenModal} />
                        ))}
                    </ul>
                </section>
            )}

            <Popup characterInfo={selectedCharacter} setCharacterInfo={setSelectedCharacter}/>
        </>
    )
}

export default App
