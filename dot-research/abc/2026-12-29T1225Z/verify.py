#!/usr/bin/env python3
"""Independent direct-scan RUP proof for every single spatial four-volume flip on 13 labels."""
import itertools as it,json,sys,pathlib
N=13
CORE=[2,4,5,6,7,8,9,10,11,12,13,14,15,18,19,21,24,25,28,29,32,33,36,38,39,40,41,43,44,45,49,50,52,53,54,55,57,58,59,60,61,62,63,64,65,66,68,69,70,71,73,75,76,78,80,82,85,87,89,91,92,93,94,95,96,98,99,100,101,102,103,104,106,107,108,109,110,111,117,121,123,126,127,130,133,135,137,139,142,143,145,147,148,149,150,151,152,153,154,160,164,166,167,168,169,170,171,172,173,174,177,182,185,186,188,189,190,192,200,204,207,211,217,222,224,228,229,230,232,234,240,243,246,248,250,255,256,260,262,266,268,270,272,274,276,278,293,294,306,316,323,327,328,335,336,340,341,357,360,363,373,374,377,390,393,404,408,409,411,423,424,427,433,438,441,443,444,447,455,458,461,464,468,470,488,492,498,507,515,519,520,527,538,542,544,549,553,557,563,564,565,566,567,569,570,572,578,580,584,585,590,595,602,603,607,609,614,619,621,623,634,637,643,644,648,652,653,655,656,658,659,663,668,672,673,676,677,679,713,716,728,744,765,778,785,791,889,898,899,944,964,976,982,998,1003,1012,1013,1017,1018,1022,1028,1037,1049,1053,1054,1056,1060,1061,1064,1066,1072,1111,1118,1126,1143,1149,1155,1160,1163,1165,1169,1180,1190,1194,1205,1209,1214,1218,1222,1223,1225,1231,1233,1235,1251,1253,1254,1255,1265,1272,1278,1284,1293,1294,1309,1313,1314,1318,1344,1350,1354,1359,1364,1366,1368,1370,1375,1376,1380,1381,1385,1387,1388,1389,1390,1391,1392,1395,1397,1401,1412,1418,1419,1420,1422,1426,1430,1435,1438,1440,1443,1452,1454,1456,1461,1466,1479,1483,1498,1502,1522,1525,1528,1530,1534,1535,1539,1540,1542,1548,1573,1582,1583,1585,1586,1589,1590,1604,1608,1622,1625,1631,1639,1646,1648,1649,1651,1655,1663,1664,1665,1670,1671,1675,1679,1684,1687,1689,1690,1698,1710,1713,1721,1739,1741,1755,1760,1761,1763,1764,1766,1768,1770,1771,1773,1781,1786,1791,1796,1805,1810,1814,1815,1824,1827,1829,1834,1835,1838,1843,1848,1854,1855,1858,1864,1872,1877,1881,1882,1885,1887,1892,1893,1897,1898,1905,1907,1923,1926,1930,1932,1939,1941,1944,1945,1953,1954,1955,1956,1960,1962,1964,1972,1978,1979,1981,1986,2002,2005,2006,2007,2013,2016,2032,2033,2036,2037,2039,2041,2047,2049,2052,2056,2057,2063,2064,2065,2066,2067,2070,2071,2072,2074,2077,2080,2081,2082,2084,2087,2090,2102,2104,2105,2106,2107,2113,2122,2143,2170,2171,2176,2177,2179,2187,2190,2192,2197,2205,2211,2220,2221,2230,2234,2244,2246,2249,2255,2256,2257,2260,2265,2274,2276,2280,2283,2286,2287,2289,2298,2300,2305,2306,2309,2311,2314,2319,2320,2324,2326,2334,2335,2336,2337,2345,2346,2348,2351,2353,2377,2383,2387,2391,2396,2402,2409,2428,2444,2457,2458,2464,2466,2470,2476,2478,2481,2510,2517,2526,2529,2532,2537,2541,2553,2557,2568,2576,2600,2609,2617,2642,2716,2740,2749,2758,2814,2822,2824,2826,2828,2829,2831,2839,2847,2854,2855,2856,2869,2877,2880,2881,2885,2891,2896,2897,2910,2912,2914,2916,2918,2921,2929,2932,2937,2939,2944,2947,2953,2955,2963,2976,2985,2986,2988,2996,2998,3000,3002,3007,3016,3018,3022,3025,3028,3042,3047,3051,3053,3056,3061,3062,3068,3076,3078,3079,3084,3087,3088,3090,3093,3109,3110,3120,3123,3137,3140,3145,3149,3154,3158,3159,3160,3164,3166,3175,3177,3185,3186,3190,3191,3196,3199,3200,3201,3208,3215,3216,3218,3221,3223,3224,3225,3226,3227,3229,3230,3231,3232,3234]
ORIGINAL_PARTS=[((0,2,4),(1,3,5)),((0,2,5),(1,3,4)),((0,3,5),(1,2,4))]
def mask(I):return sum(1<<i for i in I)

def setup():
    sep=lambda t:all((i+1)%N not in t for i in t)
    V=[t for t in it.combinations(range(N),3) if sep(t)];I={t:i+1 for i,t in enumerate(V)}
    A=[tuple(I[t] for t in it.combinations(f,3)) for f in it.combinations(range(N),5) if sep(f)]
    return V,I,A

def conflicts(Q,original=False):
    V,I,A=setup();B=[];labels=[]
    parts=[p for p in it.combinations(range(6),3) if 0 in p]
    if original:parts=[p for p,_ in ORIGINAL_PARTS]
    for f in it.combinations(range(N),6):
        for p in parts:
            T=tuple(f[j] for j in p);U=tuple(i for i in f if i not in T)
            if T not in I or U not in I:continue
            if original or intersect(f,T,Q):
                B.append((-I[T],-I[U]));labels.append((f,T))
    return V,A,B,labels

def intersect(f,T,Q):
    # Five-label affine circuit has cofactors from the specified four signs.
    for skip in range(6):
        J=f[:skip]+f[skip+1:];m=mask(J)
        s=[(-1 if j%2 else 1)*(-1 if m^(1<<i)==Q else 1)*(1 if i in T else -1) for j,i in enumerate(J)]
        if all(x==s[0] for x in s):return True
    return False

def rup_verify(B,P):
    db=list(B)
    def rup(C):
        z=set(-x for x in C)
        if any(-x in z for x in z):return True
        while True:
            changed=False
            for row in db:
                if any(x in z for x in row):continue
                u=[x for x in row if -x not in z]
                if not u:return True
                if len(u)==1 and u[0] not in z:z.add(u[0]);changed=True
            if not changed:return False
    assert P[-1]==[]
    for j,C in enumerate(P):
        assert all(isinstance(x,int) and 1<=abs(x)<=156 for x in C)
        assert len(C)==len(set(C)) and rup(C),(j,C)
        db.append(tuple(C))

def main(data):
    V,A,B,L=conflicts(0,True)
    assert (len(V),len(A),len(B),len(CORE))==(156,91,3144,688)
    P=data['original'];assert len(P)==93 and sum(map(len,P))==855
    rup_verify([(A+B)[j] for j in CORE],P)
    windows=[mask((i+j)%N for j in range(4)) for i in range(N)]
    # Direct combinatorial GP interlace witnesses for every non-window Q.
    impossible=0
    for J in it.combinations(range(N),4):
        O=[i for i in range(N) if i not in J]
        witness=any(any(a<x<b for x in O) and any(x<a or x>b for x in O) for a,b in it.combinations(J,2))
        assert witness==(mask(J) not in windows)
        impossible+=int(witness)
    assert impossible==702
    old=0;new=0;additions=0;literals=0
    for start,Q in enumerate(windows):
        if start in [0,9,10,11,12]:
            assert all(intersect(*L[j-91],Q) for j in CORE if j>=91)
            old+=1
        else:
            _,A2,B2,_=conflicts(Q)
            assert (len(A2),len(B2))==(91,3136)
            proof=data['windows'][str(start)]
            rup_verify(A2+B2,proof)
            additions+=len(proof);literals+=sum(map(len,proof));new+=1
            print('window',start,'verified',len(proof),'additions',flush=True)
    assert (old,new,additions,literals)==(5,8,864,8925)
    print('All 13 cyclic windows: five old sparse proofs, eight new RUP proofs. 702 nonwindows excluded by GP interlacement. All checks pass.',flush=True)
if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='--stdin':data=json.load(sys.stdin)
    else:data=json.loads(pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'certificates.json').read_text())
    main(data)
