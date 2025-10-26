function gamma(x) {
    tmp = (x - 0.5) * Math.log(x + 4.5) - (x + 4.5)
    ser = 1.0 + 
        76.18009173   / (x + 0.0) -  86.50532033   / (x + 1.0) +
        24.01409822   / (x + 2.0) -  1.231739516   / (x + 3.0) +
        0.00120858003 / (x + 4.0) -  0.00000536382 / (x + 5.0)    
    return Math.exp(tmp + Math.log(ser * Math.sqrt(2 * Math.PI)))
}

function gammaRatio(x,y) {
    m = Math.abs(Math.max(x, y))
    if (m <= 100.0)
        return gamma(x) / gamma(y)      

    return Math.pow(2, x - y)  *  
        gammaRatio(x * 0.5, y * 0.5)  * 
        gammaRatio(x * 0.5 + 0.5, y * 0.5 + 0.5)
}

function hyperGeom(a, b, c, z, deep = 20) {
    S = 1.0, M, d;    
    for (let i = 1; i <= deep; i++) {     
        M = Math.pow(z, i)
        for (let j = 0; j < i; j++) {
                d = j;
                M *= (a + d) * (b + d) / ( (1.0 + d) * (c + d) )
        }
        S += M
    }      
    return S
}

export function tDist(x, n) {
    dN = n;
    return 0.5 + x * gammaRatio(0.5 * (dN + 1.0), 0.5 * dN) * 
               hyperGeom(0.5, 0.5 * (dN + 1.0), 1.5, -x*x / dN) / Math.sqrt(Math.PI * dN);
}