#!/usr/bin/env python3
from itertools import combinations_with_replacement
from math import comb
import json
def ideals(p,q):
    return [tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q)]
def transpose(D,p):
    return tuple(sum(row>=i for row in D) for i in range(1,p+1))
def S_ladder(W,D,a,b):
    h=(a,)+tuple(x+1 for x in W)
    if any(not h[c+1]-1<=D[c]<=h[c]-1 for c in range(b-1)):return None
    return [h[:j]+D[j:] for j in range(b)]
def V_ladder(W,D,a,b):
    return S_ladder(transpose(W,a-1),transpose(D,a-1),b,a)
def main():
    stats={"dimensions":0,"small_types":0,"outer_source_interlacings":0,
           "outer_sink_interlacings":0,"simultaneous_interlacings":0,
           "canonical_nonouter":0,"boundary_no_corner":0}
    examples=[]
    for a in range(2,8):
        for b in range(2,8):
            G=comb(a+b-2,a-1);F=comb(a+b,a)
            small=ideals(a-1,b-1);assert len(small)==G
            S=set(ideals(a,b-1));V=set(ideals(b,a-1))
            mS={(a,)+D[1:] for D in small}
            mV={(b,)+tuple(x+1 for x in transpose(W,a-1)[:-1]) for W in small}
            assert mS<=S and mV<=V
            assert len(mS)==comb(a+b-3,a-1)
            assert len(mV)==comb(a+b-3,a-2)
            assert len(mS)+len(mV)==G
            assert all(D in S-mS and transpose(D,a-1) in V-mV for D in small)
            n=len(S-mS)+len(V-mV)+2*G;assert n==F+G
            boundary={D for D in small if D[0]==a-1 or D[-1]>0}
            assert len(boundary)==G-comb(a+b-4,a-2)
            n2=len(S-mS)+len(V-mV)+G+len(boundary)
            assert n2==F+len(boundary)
            for W in small:
                for D in small:
                    SL=S_ladder(W,D,a,b);VL=V_ladder(W,D,a,b)
                    if SL is not None:
                        assert all(s in S for s in SL)
                        assert SL[0] not in mS and SL[1] in mS
                        kS=sum(s in mS for s in SL[1:])
                        assert kS>=1
                        stats["outer_source_interlacings"]+=1
                    if VL is not None:
                        assert all(v in V for v in VL)
                        assert VL[0] not in mV and VL[-1] in mV
                        kV=sum(v in mV for v in VL[1:])
                        assert kV>=1
                        stats["outer_sink_interlacings"]+=1
                    if SL is not None and VL is not None:
                        assert kS+kV>=2
                        stats["simultaneous_interlacings"]+=1
            for D in small:
                SL=S_ladder(D,D,a,b);VL=V_ladder(D,D,a,b)
                assert SL is not None and VL is not None and VL[-1] in mV
                stats["canonical_nonouter"]+=1
                if D in boundary:
                    if D[0]==a-1:assert D[0]+1>a-1
                    if D[-1]>0:assert transpose(D,a-1)[0]==b-1
                    stats["boundary_no_corner"]+=1
            stats["dimensions"]+=1;stats["small_types"]+=G
            if (a,b) in [(2,2),(3,3),(4,4),(7,7)]:
                examples.append(dict(a=a,b=b,F=F,G=G,deltaS=len(mS),deltaV=len(mV),
                                     full_bank=n,boundary_bank=n2))
    print(json.dumps({"stats":stats,"examples":examples},indent=2,sort_keys=True))
if __name__=="__main__":main()
