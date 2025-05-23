import TextField from "@/Components/TextField/TextFieldText";
import React from "react";

interface SearchTicketProps {
    searchValue: string;
    error: boolean;
    setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}
const SearchTicket: React.FC<SearchTicketProps> = ({ searchValue, setSearchValue, error }) => {
    console.log(searchValue);
    return (
        <>
            {error ?
                (<TextField title="Tìm kiếm vé"
                    width="50rem"
                    height="4rem"
                    fontSize="20px"
                    border="1px solid red"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />) :
                (<TextField title="Tìm kiếm vé"
                    width="50rem"
                    height="4rem"
                    fontSize="20px"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />)}
        </>
    )
}

export default SearchTicket;