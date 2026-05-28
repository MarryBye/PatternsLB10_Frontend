import React from "react";
import debounce from "lodash.debounce";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

const SearchInput: React.FC<{ onChange: (event: React.ChangeEvent<HTMLInputElement>) => void, wait: number }> = ({ onChange, wait }) => {
  const debouncedSearch = debounce(onChange, wait);

  return (
    <div>
        <Label>Search</Label>
        <Input
          onChange={(e) => debouncedSearch(e)}
          placeholder="Search..."
          className="mt-2"
        />
    </div>
  );
};

export default SearchInput;
