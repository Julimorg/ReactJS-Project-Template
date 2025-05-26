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
            <TextField 
                title={error ? "Vui lòng không bỏ trống thông tin": "Tìm kiếm vé"}
                width="50rem"
                height="4rem"
                fontSize="20px"
                border={error ? "1px solid red" : "1px solid #d9d9d9"}
                placeholderColor= {error ? "#CD5C5C" : "#d9d9d9"}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
            />

        </>
    )
}

export default SearchTicket;