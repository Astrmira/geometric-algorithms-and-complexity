#!/usr/bin/env python3
"""Independent RUP checker, standard library only. No SAT solver."""
import base64,itertools as it,json,pathlib,sys,zlib,hashlib

def separated(A,n):
    return all((a+1)%n not in A for a in A)

def clauses(n):
    triples=[t for t in it.combinations(range(n),3) if separated(t,n)]
    var={t:i+1 for i,t in enumerate(triples)}
    cover=[tuple(var[t] for t in it.combinations(f,3))
           for f in it.combinations(range(n),5) if separated(f,n)]
    conflicts=[(-var[f[::2]],-var[f[1::2]]) for f in it.combinations(range(n),6)]
    return triples,cover,conflicts

CORE=[0,2,3,4,6,13,15,17,21,22,24,27,49,51,53,58,60,63,73,74,76,79,83,140,142,144,149,151,152,154,165,167,170,174,195,197,200,204,209,210,212,213,214,216,223,225,227,232,234,236,237,259,261,263,268,270,273,284,286,289,293,312,342,350,352,354,359,361,364,375,377,380,384,385,392,404,405,407,410,414,419,420,422,424,431,433,436,438,456,458,463,472,511,513,518,527,541,546,547,548,549,550,555,557,559,560,571,573,576,580,601,603,606,610,611,615,616,618,619,623,632,646,650,651,653,656,660,665,666,671,672,674,676,678,679,680,682,693,695,697,698,699,701,709,710,712,714,716,723,724,725,729,731,732,734,737,779,781,789,793,795,797,798,799,801,810,812,814,816,823,824,825,827,832,834,837,847,849,860,862,873,874,876,878,880,887,889,891,896,898,901,902,909,911,923,925,927,932,934,937,948,950,953,956,957,1178,1180,1182,1184,1186,1195,1197,1199,1201,1208,1210,1212,1217,1219,1222,1234,1245,1259,1261,1263,1265,1272,1274,1276,1281,1283,1286,1287,1294,1308,1310,1312,1317,1319,1322,1333,1335,1338,1342,1463,1465,1467,1469,1476,1478,1480,1485,1487,1490,1512,1514,1516,1521,1523,1526,1537,1539,1542,1546,1603,1605,1612,1614,1617,1628,1630,1633,1637,1653,1657,1658,1660,1663,1667,1672,1947,1949,1951,1960,1969,2002,2009,2011,2018,2038,2043,2183,2213,2215,2222,2242,2247,2321,2338,2388,2390,2392,2394,2395,2396,2405,2407,2409,2411,2418,2420,2422,2425,2427,2428,2429,2430,2432,2469,2471,2475,2482,2486,2491,2493,2496,2518,2520,2522,2527,2529,2532,2543,2545,2548,2552,2673,2675,2677,2679,2686,2688,2690,2697,2700,2722,2724,2726,2731,2733,2736,2749,2752,2756,2813,2815,2817,2822,2824,2827,2838,2840,2847,2868,2870,2873,2876,2877,2882,3038,3040,3051,3076,3107,3146,3163,3167,3198,3203,3207,3212,3213,3215,3217,3219,3226,3228,3230,3234,3237,3239,3240,3262,3264,3266,3271,3273,3276,3287,3289,3292,3296,3353,3355,3357,3362,3364,3367,3378,3380,3383,3408,3410,3413,3416,3417,3422,3439,3443,3499,3503,3534,3536,3549,3551,3553,3558,3560,3563,3574,3576,3579,3583,3604,3606,3609,3612,3613,3618,3654,3656,3659,3663,3668,3669,3674,3675,3677,3678,3679,3681,3683,3694,3696,3698,3700,3710,3711,3713,3720,3722,3727,3775,3777,3779,3781,3790,3791,3792,3794,3801,3803,3808,3836,3839,3841,3843,3850,3852,3857,3875,3877,3882,3891,4060,4062,4063,4064,4066,4075,4077,4079,4086,4088,4093,4124,4126,4128,4135,4137,4142,4160,4162,4167,4176,4217,4264,4266,4268,4275,4277,4282,4300,4302,4307,4316,4323,4355,4357,4362,4371,4385,4390,4392,4417,4426,4601,4603,4610,4612,4617,4646,4648,4653,4665,4667,4669,4786,4788,4793,4809,4864,4881,4885,4887,4889,4891,4900,4902,4904,4911,4913,4918,4949,4951,4953,4960,4962,4967,4985,4987,4992,5001,5089,5091,5093,5100,5102,5107,5125,5127,5132,5141,5180,5182,5187,5196,5210,5215,5217,5228,5236,5241,5272,5277,5326,5328,5333,5345,5349,5404,5421,5425,5427,5429,5436,5438,5443,5461,5463,5468,5477,5516,5518,5523,5532,5546,5578,5600,5606,5616,5620,5621,5623,5628,5637,5656,5658,5670,5676,5677,5679,5681,5682,5683,5685,5694,5696,5698,5699,5700,5707,5709,5711,5716,5718,5721,5758,5760,5762,5764,5771,5773,5775,5780,5782,5785,5793,5795,5807,5809,5811,5816,5818,5821,5822,5827,5832,5834,5837,5841,5962,5964,5966,5968,5975,5977,5979,5984,5986,5989,6011,6013,6015,6020,6022,6025,6026,6036,6038,6041,6045,6102,6104,6106,6113,6116,6127,6129,6132,6136,6157,6159,6162,6166,6171,6327,6329,6336,6361,6435,6452,6502,6504,6505,6506,6508,6515,6517,6519,6524,6526,6529,6551,6553,6555,6562,6565,6576,6578,6581,6585,6642,6644,6646,6651,6653,6656,6667,6669,6672,6676,6697,6699,6702,6706,6711,6728,6788,6838,6840,6842,6847,6849,6852,6863,6865,6868,6872,6893,6895,6898,6902,6906,6943,6945,6948,6952,6957,6963,6964,6966,6967,6968,6970,6971,6979,6983,6984,6990,6992,6997,7028,7030,7032,7039,7041,7046,7055,7057,7062,7064,7066,7071,7074,7078,7080,7168,7170,7172,7179,7181,7186,7195,7197,7206,7211,7220,7259,7261,7266,7275,7289,7405,7407,7412,7424,7426,7428,7483,7504,7506,7508,7517,7522,7547,7556,7559,7595,7597,7602,7609,7611,7614,7625,7630,7679,7700,7702,7705,7707,7716,7730,7750,7755,7756,7758,7759,7760,7762,7769,7771,7773,7777,7778,7780,7782,7783,7805,7807,7809,7814,7816,7819,7830,7832,7835,7839,7896,7898,7900,7907,7910,7921,7923,7926,7930,7951,7956,7960,7965,8042,8092,8094,8096,8101,8103,8106,8117,8119,8122,8126,8147,8149,8152,8156,8160,8161,8162,8164,8169,8197,8199,8202,8211,8212,8217,8218,8220,8222,8231,8236,8254,8256,8261,8268,8270,8273,8309,8311,8312,8316,8323,8325,8328,8339,8393,8414,8416,8419,8421,8430,8444,8464,8470,8472,8473,8474,8479,8481,8484,8497,8500,8504,8525,8527,8530,8534,8538,8539,8575,8577,8580,8584,8589,8590,8595,8596,8598,8599,8601,8603,8612,8626,8645,8646,8651,8652,8654,8657,8661,8666,8672,8673,8679]
WITNESS=[16520,32848,5122,5128,37,42,4624,32900,18433,33026,16900,9220,17409,10242,16897,8712,43008,133,8272,9224,32904,69,8336,8456,9218,33028,16516,4616,4368,4416,16644,2576,32898,8352,33282,16464,2368,41,2336,2592,8464,10241,4256,4384,16456,16898,16648,33284,81,1312,21,1344,18434,32840,4240,17410,5124,2568,8708]

def verify_encoded(encoded,verbose=True):
    encoded="".join(encoded.split())
    proof=json.loads(zlib.decompress(base64.b64decode(encoded,validate=True)))
    V,A,B=clauses(16)
    assert (len(V),len(A),len(B))==(352,672,8008)
    assert len(proof)==6347 and sum(map(len,proof))==126423 and proof[-1]==[]
    n=len(V); db=[]; occ=[[] for _ in range(2*n+1)]; units=[]
    def add(C):
        assert all(isinstance(x,int) and x and abs(x)<=n for x in C)
        assert len(C)==len(set(C))
        i=len(db);db.append(tuple(C))
        for x in C:occ[x+n].append(i)
        if len(C)<=1:units.append(i)
    assert len(CORE)==965 and len([i for i in CORE if i<len(A)])==130
    for i in CORE:add((A+B)[i])
    def rup(C):
        # This is deliberately not a watched-literal checker: it counts false
        # literals through full occurrences and reexamines candidate units.
        assignments=[0]*(n+1);false_count=[0]*len(db);queue=[]
        def put(l):
            j=abs(l);s=1 if l>0 else -1
            if assignments[j]!=0:return assignments[j]==s
            assignments[j]=s;queue.append(l);return True
        for l in C:
            if not put(-l):return True
        for i in units:
            if not db[i] or not put(db[i][0]):return True
        p=0
        while p<len(queue):
            f=-queue[p];p+=1
            for i in occ[f+n]:
                false_count[i]+=1
                row=db[i]
                if false_count[i]+1<len(row):continue
                # Some false assignments can already be queued but not yet
                # counted. Recompute surviving literals from actual assignments.
                left=[l for l in row if assignments[abs(l)]*(1 if l>0 else -1)>=0]
                if not left:return True
                if len(left)==1 and not put(left[0]):return True
        return False
    for k,C in enumerate(proof,1):
        assert rup(C),("RUP failure",k,C)
        add(C)
        if verbose and k%1000==0:print("checked",k,flush=True)
    digest=hashlib.sha256(encoded.encode("ascii")).hexdigest()
    assert digest=="69e69547db7696657a53e2856df5796c8f0f94e6dd8521abe7c09ccdc124670f"
    print("UNSAT independently certified: 352 variables, 965 core clauses,",
          len(proof),"RUP additions; SHA256 of joined ASCII certificate:",digest,flush=True)
    return digest

def verify_critical():
    V,A,B=clauses(16);M=lambda t:sum(1<<i for i in t)
    six=[M(x) for x in it.combinations(range(16),6)]
    retained={six[i-len(A)] for i in CORE if i>=len(A)}
    assert len(retained)==835
    def rot(m):return ((m<<1)|(m>>15))&65535
    def rev(m):return sum(1<<((-i)%16) for i in range(16) if m&(1<<i))
    def orbit(m):
        out=set();x=m;y=rev(m)
        for _ in range(16):
            out.update((x,y));x=rot(x);y=rot(y)
        return out
    seen=set();contained=[];orbits=0
    for m in six:
        if m in seen:continue
        O=orbit(m);seen.update(O);orbits+=1
        if O<=retained:contained.append(O)
    assert orbits==280 and contained==[orbit(63)]
    C={i+1 for i,t in enumerate(V) if M(t) in WITNESS}
    assert len(C)==len(WITNESS)==59
    ok=lambda D:any((x>0 and x in C) or (x<0 and -x not in C) for x in D)
    assert all(map(ok,A))
    assert [six[i] for i,D in enumerate(B) if not ok(D)]==[63]
    print("835 conflicts, 130 cover clauses; 280 dihedral orbits; only consecutive-six orbit is fully retained; explicit 59-triple witness violates exactly mask 63",flush=True)

def verify_15():
    witness=[21,672,1288,2312,1184,2568,69,1296,4136,8258,16452,8449,8705,16424,16450,16514,21504,2128,37,4176,8232,5121,2562,4356,2208,9217,8260,4610,1168,2192,2306,2564,16404,4228,4232,4168,656,16642,16420,4354,9218,8452,8264,8324,8328]
    V,A,B=clauses(15); wanted=set(witness)
    mask=lambda t:sum(1<<i for i in t)
    chosen={i+1 for i,t in enumerate(V) if mask(t) in wanted}
    assert (len(V),len(A),len(B),len(chosen))==(275,378,5005,45)
    ok=lambda C:any((x>0 and x in chosen) or (x<0 and -x not in chosen) for x in C)
    assert all(map(ok,A+B))
    print("15-label abstract SAT control: 45 chosen triples, 378 cover and 5005 conflict clauses",flush=True)

if __name__=="__main__":
    if len(sys.argv)>1 and sys.argv[1]=="--stdin":
        data=[]
        for line in sys.stdin:
            if line.strip()=="END":break
            data.append(line)
        encoded="".join(data)
    else:
        root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else ".")
        paths=sorted(root.glob("proof64-*.txt"))
        assert len(paths)==6, paths
        encoded="".join(p.read_text() for p in paths)
    verify_encoded(encoded)
    verify_critical()
    verify_15()
