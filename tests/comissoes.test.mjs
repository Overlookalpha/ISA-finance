import test from 'node:test';
import assert from 'node:assert/strict';
import {partilhaEntrada, dividirFundo} from '../js/comissoes.mjs';

test('Antes do corte mantém os dois percentuais', () => {
    assert.deepEqual(partilhaEntrada(100, new Date('2026-11-30T23:59:59Z')), {isaias:12,evellyn:12,empresa:76,taxa:12});
    assert.deepEqual(dividirFundo(27, '2026-11'), {isaias:13.5,evellyn:13.5});
});
test('Desde dezembro mantém 12 e aplica 15 inclusive nos anos seguintes', () => {
    for (const mes of ['2026-12','2027-01']) {
        assert.deepEqual(partilhaEntrada(100, new Date(mes+'-01T00:00:00Z')), {isaias:12,evellyn:15,empresa:73,taxa:15});
        assert.deepEqual(dividirFundo(27, mes), {isaias:12,evellyn:15});
    }
});
test('Conserva todos os centavos', () => {
    for(let i=1;i<=10000;i++) {
        const p=partilhaEntrada(i/100,new Date('2026-12-01'));
        assert.equal(Math.round((p.isaias+p.evellyn+p.empresa)*100),i);
        const f=dividirFundo(i/100,'2026-12');
        assert.equal(Math.round((f.isaias+f.evellyn)*100),i);
    }
});
