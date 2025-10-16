import React from 'react'

export default function Category({ finalCategory, setCatName }) {
  let cat = finalCategory.map((v, i) => {
    const name = typeof v === "string" ? v : v.name || "Unknown";
    const slug = typeof v === "string" ? v : v.slug || v.name || "";

    return (
      <li
        onClick={() => setCatName(slug)}  
        key={i}
        className="bg-[#ccc] p-[7px] cursor-pointer font-serif font-[500] mb-2 hover:bg-gray-400 transition"
      >
        {name}
      </li>
    );
  });

  return (
    <div>
      <h3 className="text-[25px] font-[600] p-[10px]">Product Category</h3>
      <ul>{cat}</ul>
    </div>
  );
}
