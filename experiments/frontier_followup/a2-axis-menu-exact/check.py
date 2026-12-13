import itertools as I, random, json
from fractions import Fraction as F
import networkx as nx

def sq(a,b): return sum((x-y)**2 for x,y in zip(a,b))
def universe(P,E):
    cs={}
    for s,t in I.permutations(range(len(P)),2):
        cs[s,t]=frozenset(e for e in E if s in e and sq(P[e[0] if e[1]==s else e[1]],P[t])<sq(P[s],P[t]))
    return cs
def combinations(P): return tuple(I.combinations(range(len(P)),2))
def axis(P):
    Q={}
    for s,p in enumerate(P):
        for i in range(len(p)):
            for sg in (-1,1):
                eligible=[(sg*(q[i]-p[i]),t) for t,q in enumerate(P) if sg*(q[i]-p[i])>0 and all(p[j]==q[j] for j in range(len(p)) if i!=j)]
                if eligible:
                    _,t=min(eligible);Q[s,t]=i
    return Q
def mins(cs):
    forced=set(e for c in cs.values() if len(c)==1 for e in c)
    if any(not c for c in cs.values()): raise ValueError("infeasible")
    rows={c for c in cs.values() if c.isdisjoint(forced)}
    return forced,{c for c in rows if not any(b<c for b in rows)}
def represents(allc,ac): return all(any(a<=b for a in ac.values()) for b in allc.values())
def paid(c,S): return all(not r.isdisjoint(S) for r in c.values())
def match(rows,E,w):
    rows=list(rows)
    if not rows: return set()
    owners={e:[i for i,r in enumerate(rows) if e in r] for e in E}
    assert max(map(len,owners.values()))<=2
    cheap=[min(r,key=lambda e:(w[e],e)) for r in rows]
    G=nx.Graph();G.add_nodes_from(range(len(rows)))
    scale=1
    import math
    for v in w.values():scale=math.lcm(scale,F(v).denominator)
    for e,(es) in owners.items():
        if len(es)!=2:continue
        a,b=es; z=w[cheap[a]]+w[cheap[b]]-w[e]
        if z>0 and (not G.has_edge(a,b) or z*scale>G[a][b]['weight']):
            G.add_edge(a,b,weight=int(z*scale),edge=e)
    M=nx.max_weight_matching(G); taken={i for e in M for i in e}
    return {G[a][b]['edge'] for a,b in M} | {e for i,e in enumerate(cheap) if i not in taken}
def brute(E,w,cs):
    fs={0:0}
    for e in E:
        mask=sum(1<<i for i,c in enumerate(cs.values()) if e in c)
        for m,v in tuple(fs.items()):
            z=m|mask; nv=v+w[e]
            if z not in fs or nv<fs[z]:fs[z]=nv
    return fs[(1<<len(cs))-1]

def main():
    R=random.Random(61243); panel=0; total=0
    for _ in range(96):
        x=[0,F(R.randint(1,9),9),F(R.randint(11,29),9)]
        y=[0,F(4+R.randint(1,9),9)]
        # Strictly separated x before y by making vertical gap exactly larger.
        y[1]+=x[-1]
        P=list(I.product(x,y)); E=combinations(P); C=universe(P,E); A=axis(P); AC={i:C[i] for i in A}
        assert represents(C,AC)
        for e in E:
            types=[A[a] for a,c in AC.items() if e in c]
            assert len(types)<=2 and len(set(types))<=1
        w={e:F(R.randrange(42),R.randrange(1,7)) for e in E}
        S=match(AC.values(),E,w); assert paid(C,S)
        sc=sum(w[e] for e in S); assert sc==brute(E,w,C)
        panel+=1;total+=sc
    # Equal-step deliberate ties and low aspect, not separated strictly.
    Q=list(I.product(range(3),repeat=2));EQ=combinations(Q);CQ=universe(Q,EQ);AQ=axis(Q)
    assert represents(CQ,{a:CQ[a] for a in AQ})
    assert all(len(CQ[a])==1 for a in AQ)
    # 36 physical points in three dimensions; arbitrary weights can prefer
    # a required edge that also changes both earlier coordinates.
    P=list(I.product((-2,-1,1,3),(0,6,13),(0,40,89)));E=combinations(P); C=universe(P,E); A=axis(P); AC={i:C[i] for i in A}
    assert represents(C,AC)
    w={e:F(R.randrange(60),R.randrange(1,7)) for e in E}
    s=P.index((-2,0,0));u=P.index((-1,6,40)); spec=(s,u)
    for e in E:
        if s in e and e!=spec and e in AC[s,P.index((-2,0,40))]: w[e]=10_000
    w[spec]=0; S=match(AC.values(),E,w);assert spec in S and paid(C,S)
    assert tuple(P[s][j]!=P[u][j] for j in range(3))==(True,True,True)
    high=str(sum(w[e] for e in S))
    # Nonseparated physical arithmetic obstruction.
    P=list(I.product((-9,0,10),repeat=2)); E=combinations(P); C=universe(P,E); A=axis(P); AC={i:C[i] for i in A}
    s=P.index((0,0)); t=P.index((10,10)); good={tuple(sorted((s,P.index(p)))) for p in ((10,-9),(-9,10),(-9,0),(0,-9))}
    cheap={e for e in E if s not in e or e in good}
    assert paid(AC,cheap) and [a for a,c in C.items() if not c&cheap]==[(s,t)]
    assert not any(c<=C[s,t] for c in AC.values())
    w={e:int(e not in cheap) for e in E}
    forced, mm=mins(C)
    assert all(a.isdisjoint(forced) for a in mm) and len(mm)>0
    obstruction=next((a,b) for a,b in I.combinations(mm,2) if a&b)
    assert all(len(z)>=2 for z in obstruction)
    # Illustrate strict-positive gap via all cheap costs=1 and expensive 1000.
    wp={e:1 if e in cheap else 1000 for e in E}
    Sp=match(AC.values(),E,wp);assert sum(wp[e] for e in Sp)<1000
    # Independent sharp recognition check on 144 arbitrary finite Euclidean menus.
    # Check no presumed disjointness from angular directions or from the generator.
    recognized=0; rejected=0
    for _ in range(144):
        P=tuple(R.sample(list(I.product(range(-3,4),repeat=2)),6));E=combinations(P); C=universe(P,E)
        f,mn=mins(C);isgood=all(a.isdisjoint(b) for a,b in I.combinations(mn,2))
        w={e:F(R.randrange(35),R.randrange(1,7)) for e in E}
        if isgood:
            S=f|match(mn, E,w); assert paid(C,S) and sum(w[e] for e in S)==brute(E,w,C);recognized+=1
        else:
            a,b=next((a,b) for a,b in I.combinations(mn,2) if a&b)
            # Dropping either local minimum provably changes the accepted sets,
            # even if one retains all other raw requirements.
            for bad in (a,b):
                S=set(E)-bad
                assert all(c& S for c in C.values() if c!=bad)
                assert not paid(C,S)
            rejected+=1
    print(json.dumps(dict(exact_rational_separated=panel, separated_sum_cost=str(total), cubic_points=36,cubic_min_cost=high,
        true_obstruction_opt=1,axis_obstruction_opt=0,strictly_positive_axis_opt=sum(wp[e] for e in Sp),
        angular_menus_exact=recognized,angular_menus_rejected=rejected),sort_keys=True))
if __name__=='__main__':main()
