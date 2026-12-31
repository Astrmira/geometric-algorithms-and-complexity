"""All outside deletion masks for all minimal absent GP ordinary targets in R^3."""
from pathlib import Path
import itertools as I,json,collections
from core import dot,mask,kernel,det
from fractions import Fraction as F
D=Path(__file__).parent
C=I.combinations

def subs(m):
    s=m
    while True:
        yield s
        if not s:return
        s=(s-1)&m

def catalogue(P):
    n=len(P);N=(1<<(n+1))-1;M=(1<<n)-1
    Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
    rays=[0]*(1<<n);checks=0;edges=set()
    for ix in C(range(n+1),4):
        w=kernel([Y[i]for i in ix]);assert any(w)
        z=[dot(w,p)for p in Y];checks+=n+1
        a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
        assert (a|b).bit_count()==n-3
        for u,v in ((a,b),(b,a)):
            if u>>n:continue
            for s in subs(M&~(u|v)):rays[u|s]|=u|v
            if ix[-1]<n and not u:edges.update(mask(e)for e in C(ix,2))
    return [r==N for r in rays],checks,edges

def guards(P):
    # Unique full-support physical affine Radon circuit on every d+2=5 subset.
    G=collections.defaultdict(list);n=len(P)
    for ix in C(range(n),5):
        V=[[1,*P[i]] for i in ix]
        w=[(-1)**j*det(V[:j]+V[j+1:]) for j in range(5)]
        assert all(w) and sum(w)==0 and all(sum(t*P[i][k]for t,i in zip(w,ix))==0 for k in range(3))
        delta=sum(t*dot(P[i],P[i])for t,i in zip(w,ix));assert delta
        if delta<0:w=[-a for a in w];delta=-delta
        a=mask(i for i,t in zip(ix,w)if t>0);b=mask(i for i,t in zip(ix,w)if t<0);assert 2<=a.bit_count()<=4
        # Homogeneous exact relation includes pole, normalization is unnecessary.
        G[a].append((b,ix,w,delta))
    return G

def compact(m,O):
    return sum(1<<j for j,i in enumerate(O)if m>>i&1)

def match(E):
    # Each guard crosses the target plane; caller verifies coloring.
    A=collections.defaultdict(list)
    for i,j in E:A[i].append(j)
    ma={}
    def aug(i,seen):
        for j in A[i]:
            if j in seen:continue
            seen.add(j)
            if j not in ma or aug(ma[j],seen):ma[j]=i;return True
        return False
    for i in sorted(A):aug(i,set())
    return sorted((i,j)for j,i in ma.items())

def dominance(P,S,E):
    # Compare all primitive affine-projection contributions, no floating point.
    a,b,c=[P[i]for i in S]
    u=[b[i]-a[i]for i in range(3)];v=[c[i]-a[i]for i in range(3)]
    normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
    N=dot(normal,normal);assert N>0
    def bary_height(x):
        z=[x[i]-a[i]for i in range(3)];h=dot(normal,z);assert h
        # Projection barycentric with plane-orthogonal normal (cross product quotient).
        B=F(dot([z[1]*v[2]-z[2]*v[1],z[2]*v[0]-z[0]*v[2],z[0]*v[1]-z[1]*v[0]],normal),N)
        C0=F(dot([u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]],normal),N)
        A=1-B-C0;delta=A*dot(a,a)+B*dot(b,b)+C0*dot(c,c)-dot(x,x)
        return h,[q/abs(h) for q in (A,B,C0,delta)]
    U={i:bary_height(x)for i,x in enumerate(P)if i not in S}
    L=[i for i,(h,_)in U.items()if h>0];R=[i for i,(h,_)in U.items()if h<0];assert len(L)+len(R)==len(P)-3
    F0=[]
    for i in L:
        for j in R:
            if all(a+b>0 for a,b in zip(U[i][1],U[j][1])):F0.append((i,j))
    assert {mask(edge)for edge in F0}==set(E)
    return F0,len(L)*len(R)

def run():
    out=[];total=collections.Counter()
    for bank in json.load(open(D/'banks.json')):
        P=bank['P'];n=len(P);Full=(1<<n)-1
        truth,compare,edges=catalogue(P);G=guards(P);stat=collections.Counter();hist=collections.Counter();record=[]
        stat['physical_score_comparisons']=compare;stat['affine_Radon_circuits']=sum(map(len,G.values()))
        for k in (2,3,4):
            for S in C(range(n),k):
                T=mask(S)
                if any(not truth[s]for s in subs(T)if s!=T):continue
                stat['all_proper_subsets_true']+=1
                H=G[T]
                assert bool(H)==(not truth[T])
                if not H:continue
                stat['minimal_absent']+=1
                assert len({m for m,*_ in H})==len(H)
                O=[i for i in range(n)if not T>>i&1];K=1<<len(O);End=K-1
                # Direct independent full-score true trace catalogue restricted by any deletion.
                real=bytearray(K)
                for m in range(K):
                    a=T|mask(i for j,i in enumerate(O)if m>>j&1)
                    real[m]=truth[a]
                # A restriction trace exists iff some full trace's outside labels are deleted:
                # monotone transform with any additional deletions preserving that witness.
                for j in range(len(O)):
                    b=1<<j
                    for m in range(K):
                        if m&b:real[m]|=real[m^b]
                H0=[compact(m,O)for m,*_ in H]
                best=len(O)+1;mins=[];repaired=0
                # Exact every deletion: hits all Radon guards iff real ball trace.
                for m in range(K):
                    z=all(m&g for g in H0)
                    assert z==bool(real[m])
                    if z:
                        repaired+=1;pc=m.bit_count()
                        if pc<best:best=pc;mins=[]
                        if pc==best:mins.append(m)
                stat['deletion_masks']+=K;stat['true_repaired_masks']+=repaired
                stat['guard_cores']+=len(H);hist[k,best]+=1
                item=dict(target=S,guard_masks=sorted(m for m,*_ in H),min_delete=best,number_min_delete=len(mins))
                # Every guard inclusion-minimal on its own literal T+F stock.
                # Restricting to only T and F leaves exactly this unique guard.
                for g in H0:
                    d=End^g
                    assert not real[d] and all(real[d|(1<<j)] for j in range(len(O))if g>>j&1)
                if k==3:
                    E=[m for m,*_ in H];oriented,dc=dominance(P,S,E)
                    M=match(oriented);assert len(M)==best and len({i for e in M for i in e})==2*best
                    stat['dominance_comparisons']+=dc;stat['piercing_pairs']+=len(E)
                    stat['non_Delaunay_piercing_pairs']+=sum(e not in edges for e in E)
                    stat['disjoint_piercers_in_matchings']+=len(M)
                    item['max_piercer_matching']=M
                    if len(M)>=2:stat['multi_deletion_triples']+=1
                record.append(item)
        print(bank['name'],dict(stat),'min deletion hist',sorted(hist.items()),flush=True)
        total.update(stat);out.append(dict(name=bank['name'],stats=dict(stat),hist=[[list(k),v]for k,v in sorted(hist.items())],records=record))
    print('TOTAL',dict(total),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(controls=out,total=dict(total)),indent=2,sort_keys=True))
if __name__=='__main__':run()
