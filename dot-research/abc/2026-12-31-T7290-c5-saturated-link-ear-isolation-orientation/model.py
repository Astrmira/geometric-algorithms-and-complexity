import itertools as I,collections,json
from pathlib import Path
D=Path(__file__).parent
C=I.combinations
def m(J):return sum(1<<i for i in J)
def pairs(T):return [m(J)for J in C(T,2)]
def labels(z):return tuple(i for i in range(16)if z>>i&1)
def build():
    # x=0,y=1,a=2,b=3; two possible common-neighbor tetra groups {2,4} and {3,5};
    # p,q=6,7 force both repair triples by two common missing neighbors.
    H={m((i,j))for i in [2,4]for j in [3,5]}
    H|={m((i,j))for i in [6,7]for j in [0,1,2,3]}
    H|={m((0,j))for j in range(8,12)}|{m((1,j))for j in range(12,16)}
    G={m(J)for J in C(range(16),2)}-H
    return G,H
def check(G,H):
    n=16;U=(1<<n)-1
    HN=[m(j for j in range(n)if i!=j and m((i,j))in H)for i in range(n)]
    GN=[m(j for j in range(n)if i!=j and m((i,j))in G)for i in range(n)]
    assert min(x.bit_count()for x in GN)>=5
    assert any(all(t in G for t in pairs(J))for J in C(range(n),5))
    for i,j in C(range(n),2):
        z=HN[i]&HN[j];assert z.bit_count()<=5
        if z.bit_count()==5:assert sum(t in H for t in pairs(labels(z)))<=1
        for v in labels(z):assert (HN[v]&z).bit_count()<=1
    F={m(J)for J in C(range(n),3)if (HN[J[0]]&HN[J[1]]&HN[J[2]]).bit_count()>=2}
    allT={m(J)for J in C(range(n),3)if sum(t in G for t in pairs(J))>=2}
    assert F<=allT
    while True:
        R={e:sorted((t^e)for t in F if t&e==e)for e in H}
        assert all(len(v)<=3 for v in R.values())
        seen=set()
        for e,v in R.items():
            if len(v)==3:
                assert all((u|w)in G for u,w in C(v,2));a=sum(v);assert a not in seen;seen.add(a)
            if len(v)>=2:
                assert all((u|w)in G for u,w in C(v,2)) # GP excludes reciprocal diagonal degeneracy
        valid={t for t in allT if all(len(v)<3 or t^e in v for e,v in R.items()if t&e==e)}
        F0=set(F)
        for J in C(range(n),5):
            s=m(J);T0={m(t)for t in C(J,3)}&valid
            assert T0,(J,'empty candidate')
            if len(T0)==1:F.update(T0)
        if F==F0:break
    return F,valid,R,GN

def link(G,F,T,xy):
    vertices=[i for i in range(16)if not xy>>i&1 and all(m(e)in G for e in C(labels(xy|(1<<i)),2)) and xy|(1<<i) in T]
    required={i for i in vertices if xy|(1<<i)in F}
    E=set()
    for i,j in C(vertices,2):
        w=labels(xy|(1<<i)|(1<<j))
        if all(z in G for z in pairs(w)) and all(m(q)in T for q in C(w,3)):E.add((i,j))
    return vertices,required,E
def path_possible(V,R,E):
    n=len(V);W={i:j for j,i in enumerate(V)}
    A=[0]*n
    for i,j in E:A[W[i]]|=1<<W[j];A[W[j]]|=1<<W[i]
    req=m(W[i]for i in R);poss=[0]*(1<<n)
    for i in range(n):poss[1<<i]=1<<i
    for z in range(1,1<<n):
        end=poss[z]
        if end and z.bit_count()>=2 and z&req==req:return True
        for i in range(n):
            if end>>i&1:
                for j in range(n):
                    if A[i]>>j&1 and not z>>j&1:poss[z|(1<<j)]|=1<<j
    return False
def main():
    G,H=build();F,T,R,GN=check(G,H);xy=m((0,1));ab=m((2,3));V,W,E=link(G,F,T,xy)
    assert m((0,1,2))in F and m((0,1,3))in F and [1,2]==R[ab]
    assert V==[2,3,4,5] and E=={(2,4),(3,5)} and W=={2,3}
    assert not path_possible(V,W,E)
    assert all(any(i in e for e in E)for i in W) # each endpoint individually belongs to possible full simplex.
    print('G',len(G),'H',len(H),'mandatory',len(F),'candidate',len(T),'completions ab',R[ab],'link',V,W,E)
    (D/'synthetic.json').write_text(json.dumps(dict(G=sorted(G),H=sorted(H),mandatory=sorted(F),allowed=sorted(T),missing_pair=ab,forced_repairs=R[ab],edge=xy,vertices=V,required=sorted(W),candidate_edges=sorted(E)),indent=2)+'\n')
if __name__=='__main__':main()
