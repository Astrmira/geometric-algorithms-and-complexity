"""Genuine GP complete-bipartite piercing graph controls with arbitrary deletion debt."""
from pathlib import Path
import itertools as I,json,collections,random
from fractions import Fraction as F
from core import dot,mask,det
from verify import catalogue,guards,dominance,match
D=Path(__file__).parent
C=I.combinations
def make(m,n):
    # Integer scaled points, the intended physical coordinates divide by S.
    S=10**6;P=[[2*S,0,0],[-6*S//5,8*S//5,0],[-6*S//5,-8*S//5,0]]
    r=random.Random(97137+1009*m+17*n);tries=0
    for z in [1]*m+[-1]*n:
        while True:
            tries+=1
            p=[r.randrange(-10000,10001),r.randrange(-10000,10001),z*S+r.randrange(-10000,10001)]
            if p in P:continue
            if not all(det([[1,*q]for q in (*v,p)])for v in C(P,3)):continue
            if not all(det([[1,*q,dot(q,q)]for q in (*v,p)])for v in C(P,4)):continue
            P.append(p);break
    return P,S,tries

def main():
    out=[]
    for m,n in [(1,1),(1,4),(2,5),(4,4),(6,6),(3,8)]:
        P,S,tries=make(m,n);N=len(P);T=7;truth,checks,edges=catalogue(P);G=guards(P)
        assert all(truth[s]for s in range(7)) and not truth[7]
        E=[e for e,*_ in G[7]]
        exp={mask((i,j))for i in range(3,3+m)for j in range(3+m,N)};assert set(E)==exp
        E0,dc=dominance(P,[0,1,2],E);assert len(match(E0))==min(m,n)
        M=1<<(N-3);R=bytearray(M)
        for a in range(M):R[a]=truth[T|(a<<3)]
        for j in range(N-3):
            for a in range(M):
                if a>>j&1:R[a]|=R[a^(1<<j)]
        # True iff one full bipartition class is removed.
        A=(1<<m)-1;B=(M-1)^A
        for a in range(M):assert bool(R[a])==((a&A)==A or (a&B)==B)
        assert sum(R)==(1<<m)+(1<<n)-1
        # Literal strict witnesses to each proper S of anchor T, independent of ray table.
        # Anchor positive relation (3, 5/2, 5/2); use primitive (6,5,5).
        Ws=[]
        for t in range(1,7):
            w=[6,5,5];sel=sum(w[i]for i in range(3)if t>>i&1);oth=sum(w)-sel
            val=[5 if t>>i&1 else -F(5*sel,oth)for i in range(3)]
            ax=F(val[0],2);ay=(val[1]+F(6,5)*ax)*F(5,8);assert -F(6,5)*ax-F(8,5)*ay==val[2]
            signs=[]
            for i,p in enumerate(P):
                x,y,z=[F(c,S)for c in p];q=ax*x+ay*y-F(1,2)-x*x-y*y-z*z
                assert (q>0)==bool(t>>i&1) and q
                signs.append(str(q))
            Ws.append(dict(target=t,affine_score=[str(ax),str(ay),'0','-1/2','-1'],power_signs=signs))
        q=dict(m=m,n=n,labels=N,guards=len(E),min_delete=min(m,n),all_deletions=M,true_repaired=sum(R),dominance_comparisons=dc,score_comparisons=checks,rational_scale=S,points=P,tries=tries,proper_witnesses=Ws,matching=match(E0))
        print(m,n,{k:q[k]for k in ('guards','min_delete','all_deletions','true_repaired','tries')},flush=True);out.append(q)
    (D/'sharp-replay.json').write_text(json.dumps(out,indent=2,sort_keys=True))
if __name__=='__main__':main()
