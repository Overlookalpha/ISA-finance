export function taxaEvellyn(mes) {
    return mes >= '2026-12' ? 15 : 12;
}

export function partilhaEntrada(valor, data = new Date()) {
    const taxa = taxaEvellyn(data.toISOString().slice(0, 7));
    const centavos = Math.round(valor * 100);
    const isaias = Math.round(centavos * 12 / 100);
    const evellyn = Math.round(centavos * taxa / 100);
    return { isaias: isaias / 100, evellyn: evellyn / 100,
        empresa: (centavos - isaias - evellyn) / 100, taxa };
}

export function dividirFundo(valor, mes) {
    if (taxaEvellyn(mes) === 12) return { isaias: valor / 2, evellyn: valor / 2 };
    const centavos = Math.round(valor * 100);
    const isaias = Math.round(centavos * 12 / (12 + taxaEvellyn(mes)));
    return { isaias: isaias / 100, evellyn: (centavos - isaias) / 100 };
}
