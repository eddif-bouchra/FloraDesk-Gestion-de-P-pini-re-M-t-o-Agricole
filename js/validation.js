export function validerNom(nom) {
    return /^[\p{L}\s'-]{3,}$/u.test(nom.trim());
}

export function validerPrix(prix) {
    return /^\d+(\.\d{1,3})?$/.test(prix) && Number(prix) > 0;
}

export function validerQuantity(quantity) {
    return /^\d+$/.test(quantity);
}