export function formatNumber(number) {
    if (number === undefined || number === null || isNaN(number)) {
        return '0';
    }
    return number.toLocaleString('es-CL', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}

export function capitalizeFirstLetter(str) {
    if (str.length === 0) {
        return ""; // Handle empty strings
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}