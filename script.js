// Array of element data.
const elementsData = [
    // Period 1
    { num: 1, symbol: 'H', name: 'Hydrogen', cat: 'nonmetal', col: 1, row: 1 },
    { num: 2, symbol: 'He', name: 'Helium', cat: 'noble-gas', col: 18, row: 1 },

    // Period 2
    { num: 3, symbol: 'Li', name: 'Lithium', cat: 'alkali-metal', col: 1, row: 2 },
    { num: 4, symbol: 'Be', name: 'Beryllium', cat: 'alkaline-earth', col: 2, row: 2 },
    { num: 5, symbol: 'B', name: 'Boron', cat: 'metalloid', col: 13, row: 2 },
    { num: 6, symbol: 'C', name: 'Carbon', cat: 'nonmetal', col: 14, row: 2 },
    { num: 7, symbol: 'N', name: 'Nitrogen', cat: 'nonmetal', col: 15, row: 2 },
    { num: 8, symbol: 'O', name: 'Oxygen', cat: 'nonmetal', col: 16, row: 2 },
    { num: 9, symbol: 'F', name: 'Fluorine', cat: 'halogen', col: 17, row: 2 },
    { num: 10, symbol: 'Ne', name: 'Neon', cat: 'noble-gas', col: 18, row: 2 },

    // Period 3
    { num: 11, symbol: 'Na', name: 'Sodium', cat: 'alkali-metal', col: 1, row: 3 },
    { num: 12, symbol: 'Mg', name: 'Magnesium', cat: 'alkaline-earth', col: 2, row: 3 },
    { num: 13, symbol: 'Al', name: 'Aluminum', cat: 'post-transition', col: 13, row: 3 },
    { num: 14, symbol: 'Si', name: 'Silicon', cat: 'metalloid', col: 14, row: 3 },
    { num: 15, symbol: 'P', name: 'Phosphorus', cat: 'nonmetal', col: 15, row: 3 },
    { num: 16, symbol: 'S', name: 'Sulfur', cat: 'nonmetal', col: 16, row: 3 },
    { num: 17, symbol: 'Cl', name: 'Chlorine', cat: 'halogen', col: 17, row: 3 },
    { num: 18, symbol: 'Ar', name: 'Argon', cat: 'noble-gas', col: 18, row: 3 },

    // Period 4
    { num: 19, symbol: 'K', name: 'Potassium', cat: 'alkali-metal', col: 1, row: 4 },
    { num: 20, symbol: 'Ca', name: 'Calcium', cat: 'alkaline-earth', col: 2, row: 4 },
    { num: 21, symbol: 'Sc', name: 'Scandium', cat: 'transition-metal', col: 3, row: 4 },
    { num: 22, symbol: 'Ti', name: 'Titanium', cat: 'transition-metal', col: 4, row: 4 },
    { num: 23, symbol: 'V', name: 'Vanadium', cat: 'transition-metal', col: 5, row: 4 },
    { num: 24, symbol: 'Cr', name: 'Chromium', cat: 'transition-metal', col: 6, row: 4 },
    { num: 25, symbol: 'Mn', name: 'Manganese', cat: 'transition-metal', col: 7, row: 4 },
    { num: 26, symbol: 'Fe', name: 'Iron', cat: 'transition-metal', col: 8, row: 4 },
    { num: 27, symbol: 'Co', name: 'Cobalt', cat: 'transition-metal', col: 9, row: 4 },
    { num: 28, symbol: 'Ni', name: 'Nickel', cat: 'transition-metal', col: 10, row: 4 },
    { num: 29, symbol: 'Cu', name: 'Copper', cat: 'transition-metal', col: 11, row: 4 },
    { num: 30, symbol: 'Zn', name: 'Zinc', cat: 'transition-metal', col: 12, row: 4 },
    { num: 31, symbol: 'Ga', name: 'Gallium', cat: 'post-transition', col: 13, row: 4 },
    { num: 32, symbol: 'Ge', name: 'Germanium', cat: 'metalloid', col: 14, row: 4 },
    { num: 33, symbol: 'As', name: 'Arsenic', cat: 'metalloid', col: 15, row: 4 },
    { num: 34, symbol: 'Se', name: 'Selenium', cat: 'nonmetal', col: 16, row: 4 },
    { num: 35, symbol: 'Br', name: 'Bromine', cat: 'halogen', col: 17, row: 4 },
    { num: 36, symbol: 'Kr', name: 'Krypton', cat: 'noble-gas', col: 18, row: 4 },

    // Period 5
    { num: 37, symbol: 'Rb', name: 'Rubidium', cat: 'alkali-metal', col: 1, row: 5 },
    { num: 38, symbol: 'Sr', name: 'Strontium', cat: 'alkaline-earth', col: 2, row: 5 },
    { num: 39, symbol: 'Y', name: 'Yttrium', cat: 'transition-metal', col: 3, row: 5 },
    { num: 40, symbol: 'Zr', name: 'Zirconium', cat: 'transition-metal', col: 4, row: 5 },
    { num: 41, symbol: 'Nb', name: 'Niobium', cat: 'transition-metal', col: 5, row: 5 },
    { num: 42, symbol: 'Mo', name: 'Molybdenum', cat: 'transition-metal', col: 6, row: 5 },
    { num: 43, symbol: 'Tc', name: 'Technetium', cat: 'transition-metal', col: 7, row: 5 },
    { num: 44, symbol: 'Ru', name: 'Ruthenium', cat: 'transition-metal', col: 8, row: 5 },
    { num: 45, symbol: 'Rh', name: 'Rhodium', cat: 'transition-metal', col: 9, row: 5 },
    { num: 46, symbol: 'Pd', name: 'Palladium', cat: 'transition-metal', col: 10, row: 5 },
    { num: 47, symbol: 'Ag', name: 'Silver', cat: 'transition-metal', col: 11, row: 5 },
    { num: 48, symbol: 'Cd', name: 'Cadmium', cat: 'transition-metal', col: 12, row: 5 },
    { num: 49, symbol: 'In', name: 'Indium', cat: 'post-transition', col: 13, row: 5 },
    { num: 50, symbol: 'Sn', name: 'Tin', cat: 'post-transition', col: 14, row: 5 },
    { num: 51, symbol: 'Sb', name: 'Antimony', cat: 'metalloid', col: 15, row: 5 },
    { num: 52, symbol: 'Te', name: 'Tellurium', cat: 'metalloid', col: 16, row: 5 },
    { num: 53, symbol: 'I', name: 'Iodine', cat: 'halogen', col: 17, row: 5 },
    { num: 54, symbol: 'Xe', name: 'Xenon', cat: 'noble-gas', col: 18, row: 5 },

    // Period 6
    { num: 55, symbol: 'Cs', name: 'Cesium', cat: 'alkali-metal', col: 1, row: 6 },
    { num: 56, symbol: 'Ba', name: 'Barium', cat: 'alkaline-earth', col: 2, row: 6 },
    // Lanthanides gap
    { num: 72, symbol: 'Hf', name: 'Hafnium', cat: 'transition-metal', col: 4, row: 6 },
    { num: 73, symbol: 'Ta', name: 'Tantalum', cat: 'transition-metal', col: 5, row: 6 },
    { num: 74, symbol: 'W', name: 'Tungsten', cat: 'transition-metal', col: 6, row: 6 },
    { num: 75, symbol: 'Re', name: 'Rhenium', cat: 'transition-metal', col: 7, row: 6 },
    { num: 76, symbol: 'Os', name: 'Osmium', cat: 'transition-metal', col: 8, row: 6 },
    { num: 77, symbol: 'Ir', name: 'Iridium', cat: 'transition-metal', col: 9, row: 6 },
    { num: 78, symbol: 'Pt', name: 'Platinum', cat: 'transition-metal', col: 10, row: 6 },
    { num: 79, symbol: 'Au', name: 'Gold', cat: 'transition-metal', col: 11, row: 6 },
    { num: 80, symbol: 'Hg', name: 'Mercury', cat: 'transition-metal', col: 12, row: 6 },
    { num: 81, symbol: 'Tl', name: 'Thallium', cat: 'post-transition', col: 13, row: 6 },
    { num: 82, symbol: 'Pb', name: 'Lead', cat: 'post-transition', col: 14, row: 6 },
    { num: 83, symbol: 'Bi', name: 'Bismuth', cat: 'post-transition', col: 15, row: 6 },
    { num: 84, symbol: 'Po', name: 'Polonium', cat: 'post-transition', col: 16, row: 6 },
    { num: 85, symbol: 'At', name: 'Astatine', cat: 'metalloid', col: 17, row: 6 },
    { num: 86, symbol: 'Rn', name: 'Radon', cat: 'noble-gas', col: 18, row: 6 },

    // Period 7
    { num: 87, symbol: 'Fr', name: 'Francium', cat: 'alkali-metal', col: 1, row: 7 },
    { num: 88, symbol: 'Ra', name: 'Radium', cat: 'alkaline-earth', col: 2, row: 7 },
    // Actinides gap
    { num: 104, symbol: 'Rf', name: 'Rutherfordium', cat: 'transition-metal', col: 4, row: 7 },
    { num: 105, symbol: 'Db', name: 'Dubnium', cat: 'transition-metal', col: 5, row: 7 },
    { num: 106, symbol: 'Sg', name: 'Seaborgium', cat: 'transition-metal', col: 6, row: 7 },
    { num: 107, symbol: 'Bh', name: 'Bohrium', cat: 'transition-metal', col: 7, row: 7 },
    { num: 108, symbol: 'Hs', name: 'Hassium', cat: 'transition-metal', col: 8, row: 7 },
    { num: 109, symbol: 'Mt', name: 'Meitnerium', cat: 'unknown', col: 9, row: 7 },
    { num: 110, symbol: 'Ds', name: 'Darmstadtium', cat: 'unknown', col: 10, row: 7 },
    { num: 111, symbol: 'Rg', name: 'Roentgenium', cat: 'unknown', col: 11, row: 7 },
    { num: 112, symbol: 'Cn', name: 'Copernicium', cat: 'transition-metal', col: 12, row: 7 },
    { num: 113, symbol: 'Nh', name: 'Nihonium', cat: 'unknown', col: 13, row: 7 },
    { num: 114, symbol: 'Fl', name: 'Flerovium', cat: 'post-transition', col: 14, row: 7 },
    { num: 115, symbol: 'Mc', name: 'Moscovium', cat: 'unknown', col: 15, row: 7 },
    { num: 116, symbol: 'Lv', name: 'Livermorium', cat: 'unknown', col: 16, row: 7 },
    { num: 117, symbol: 'Ts', name: 'Tennessine', cat: 'unknown', col: 17, row: 7 },
    { num: 118, symbol: 'Og', name: 'Oganesson', cat: 'unknown', col: 18, row: 7 },

    // Lanthanides (Row 9)
    { num: 57, symbol: 'La', name: 'Lanthanum', cat: 'lanthanide', col: 3, row: 9 },
    { num: 58, symbol: 'Ce', name: 'Cerium', cat: 'lanthanide', col: 4, row: 9 },
    { num: 59, symbol: 'Pr', name: 'Praseodymium', cat: 'lanthanide', col: 5, row: 9 },
    { num: 60, symbol: 'Nd', name: 'Neodymium', cat: 'lanthanide', col: 6, row: 9 },
    { num: 61, symbol: 'Pm', name: 'Promethium', cat: 'lanthanide', col: 7, row: 9 },
    { num: 62, symbol: 'Sm', name: 'Samarium', cat: 'lanthanide', col: 8, row: 9 },
    { num: 63, symbol: 'Eu', name: 'Europium', cat: 'lanthanide', col: 9, row: 9 },
    { num: 64, symbol: 'Gd', name: 'Gadolinium', cat: 'lanthanide', col: 10, row: 9 },
    { num: 65, symbol: 'Tb', name: 'Terbium', cat: 'lanthanide', col: 11, row: 9 },
    { num: 66, symbol: 'Dy', name: 'Dysprosium', cat: 'lanthanide', col: 12, row: 9 },
    { num: 67, symbol: 'Ho', name: 'Holmium', cat: 'lanthanide', col: 13, row: 9 },
    { num: 68, symbol: 'Er', name: 'Erbium', cat: 'lanthanide', col: 14, row: 9 },
    { num: 69, symbol: 'Tm', name: 'Thulium', cat: 'lanthanide', col: 15, row: 9 },
    { num: 70, symbol: 'Yb', name: 'Ytterbium', cat: 'lanthanide', col: 16, row: 9 },
    { num: 71, symbol: 'Lu', name: 'Lutetium', cat: 'lanthanide', col: 17, row: 9 },

    // Actinides (Row 10)
    { num: 89, symbol: 'Ac', name: 'Actinium', cat: 'actinide', col: 3, row: 10 },
    { num: 90, symbol: 'Th', name: 'Thorium', cat: 'actinide', col: 4, row: 10 },
    { num: 91, symbol: 'Pa', name: 'Protactinium', cat: 'actinide', col: 5, row: 10 },
    { num: 92, symbol: 'U', name: 'Uranium', cat: 'actinide', col: 6, row: 10 },
    { num: 93, symbol: 'Np', name: 'Neptunium', cat: 'actinide', col: 7, row: 10 },
    { num: 94, symbol: 'Pu', name: 'Plutonium', cat: 'actinide', col: 8, row: 10 },
    { num: 95, symbol: 'Am', name: 'Americium', cat: 'actinide', col: 9, row: 10 },
    { num: 96, symbol: 'Cm', name: 'Curium', cat: 'actinide', col: 10, row: 10 },
    { num: 97, symbol: 'Bk', name: 'Berkelium', cat: 'actinide', col: 11, row: 10 },
    { num: 98, symbol: 'Cf', name: 'Californium', cat: 'actinide', col: 12, row: 10 },
    { num: 99, symbol: 'Es', name: 'Einsteinium', cat: 'actinide', col: 13, row: 10 },
    { num: 100, symbol: 'Fm', name: 'Fermium', cat: 'actinide', col: 14, row: 10 },
    { num: 101, symbol: 'Md', name: 'Mendelevium', cat: 'actinide', col: 15, row: 10 },
    { num: 102, symbol: 'No', name: 'Nobelium', cat: 'actinide', col: 16, row: 10 },
    { num: 103, symbol: 'Lr', name: 'Lawrencium', cat: 'actinide', col: 17, row: 10 }
];

const tableContainer = document.getElementById('periodic-table');
const infoBox = document.getElementById('info-box');

// Generate the elements and add them to the DOM
elementsData.forEach(el => {
    // Create the element div
    const elDiv = document.createElement('div');
    elDiv.classList.add('element', el.cat);
    
    // Position it accurately on the CSS Grid
    elDiv.style.gridColumn = el.col;
    elDiv.style.gridRow = el.row;

    // Add the atomic number and symbol
    elDiv.innerHTML = `
        <span class="number">${el.num}</span>
        <span class="symbol">${el.symbol}</span>
    `;

    // --- HOVER LOGIC ---
    // When the mouse enters, show placeholder text
    elDiv.addEventListener('mouseenter', () => {
        // You can expand what gets displayed here later!
        infoBox.innerHTML = `<strong>${el.name}</strong> - ${el.cat} (Atomic No. ${el.num})`;
    });

    // When the mouse leaves, revert the text
    elDiv.addEventListener('mouseleave', () => {
        infoBox.innerHTML = `Hover over an element`;
    });

    // Append it to the main grid
    tableContainer.appendChild(elDiv);
});