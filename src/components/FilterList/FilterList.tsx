import React, { useState, useMemo, useCallback } from "react";
import "./FilterList.css";

const originalList = ["1101", "1102", "1103"];

const FilterList: React.FC = () => {
    const [filterInput, setFilterInput] = useState("");

    // Filtering logic with useMemo
    const filtered = useMemo(() => {
        if (!filterInput.trim()) return originalList;

        const filterKeys = filterInput.split(" ").filter(Boolean);
        const exactMatches = filterKeys.filter((t) => originalList.includes(t));
        const partialMatches = filterKeys.filter((t) => !originalList.includes(t));

        // exact input → return เฉพาะ exact ที่ match
        if (exactMatches.length > 0) {
            return originalList.filter((item) => exactMatches.includes(item));
        }

        // ถ้าไม่มี exact → ใช้ partial match
        return originalList.filter((item) => partialMatches.every((key) => item.includes(key)));
    }, [filterInput]);

    // Reset input
    const reset = useCallback(() => setFilterInput(""), []);

    return (
        <div className="filter-list-container">
            <h2>🔍 Filter List Demo</h2>
            <div className="input-group">
                <input
                    type="text"
                    placeholder="Type e.g. 1101 1102"
                    value={filterInput}
                    onChange={(e) => setFilterInput(e.target.value)}
                />
                <button onClick={reset} className="reset-button">
                    Reset
                </button>
            </div>

            <div className="list-container">
                {filtered.length === 0 ? (
                    <p className="no-match">No matches found ❌</p>
                ) : (
                    <ul className="list">
                        {filtered.map((item) => (
                            <li key={item} className="list-item">
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default FilterList;
