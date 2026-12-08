import { useState, useEffect } from "react";

type searchProps = {
    placeholder: string;
    text: string;
    querySearch: (query: string) => void,
}

export function Search({ placeholder, text, querySearch }: searchProps) {
    const [endpoint, setEndpoint] = useState('https://rickandmortyapi.com' + '/api/character');
    const [query, setQuery] = useState('');

    useEffect(() => {
        const timeOutId = setTimeout(() => {
            querySearch(query)
        }, 700);

        return () => {
            clearTimeout(timeOutId);
        }
        
    }, [query, querySearch]);
    
    const runSearch = (name: string) => {
        setQuery(name)
        setEndpoint(`https://rickandmortyapi.com/api/character/?name=${name}`);
    }

    return(
        <>
            <section className="mortyApp-searcher">
                <input type={text} name="" id="" placeholder={placeholder} value={query} onChange={(event) => runSearch(event.target.value)} />
            </section>
        </>
    )
}