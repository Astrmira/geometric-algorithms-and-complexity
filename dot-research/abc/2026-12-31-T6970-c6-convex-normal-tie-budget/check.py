from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
import json

def det(A):
    A=[list(map(int,r)) for r in A]; n=len(A); sign=1; old=1
    for k in range(n-1):
        if not A[k][k]:
            q=next((q for q in range(k+1,n) if A[q][k]),None)
            if q is None:return 0
            A[k],A[q]=A[q],A[k];sign=-sign
        v=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*v-A[i][k]*A[k][j]
                assert z%old==0
                A[i][j]=z//old
            A[i][k]=0
        old=v
    return sign*A[-1][-1]
def cf(rows):
    out=[(-1)**j*det([r[:j]+r[j+1:] for r in rows]) for j in range(5)]
    g=0
    for x in out:g=gcd(g,x)
    return [x//max(1,g) for x in out]
def homogenize(P):
    D=lcm(*(x.denominator for x in P))
    nums=[int(x*D) for x in P]
    r=[D*D]+[D*x for x in nums]+[sum(x*x for x in nums)]
    g=0
    for x in r:g=gcd(g,x)
    return [x//g for x in r]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def detfrac(rows):
    # clear every row separately; positive factors
    z=[]
    for r in rows:
        D=lcm(*(F(x).denominator for x in r))
        z.append([int(F(x)*D) for x in r])
    return det(z)
def primitive(v):
    g=0
    for x in v:g=gcd(g,x)
    return [x//max(1,g) for x in v]
def full_inventory(rows):
    N=len(rows); start=None; start_tests=0
    for I in combinations(range(N),4):
        start_tests+=1
        c=cf([rows[z] for z in I])
        if not any(c):continue
        sg=0;ok=True
        for z in range(N):
            if z in I:continue
            v=dot(c,rows[z])
            if not v:ok=False;break
            ss=1 if v>0 else -1
            if sg and ss!=sg:ok=False;break
            sg=ss
        if ok and sg:
            start=I;L=[sg*x for x in c];break
    assert start is not None
    Fs={start:L}; queue=[start]; R={};pivots=0;ratios=0;outside=0
    def reg(I):
        for J in combinations(I,3):R.setdefault(J,set()).add(I)
    reg(start)
    for I in queue:
        L=Fs[I]
        for J in combinations(I,3):
            if len(R[J])==2:continue
            assert len(R[J])==1
            old=next(z for z in I if z not in J)
            for j in range(5):
                e=[0]*5;e[j]=1
                G=cf([rows[z] for z in J]+[e])
                v=dot(G,rows[old])
                if v:
                    if v<0:G=[-x for x in G]
                    break
            else:raise AssertionError('ridge rank')
            o=next(z for z in range(N) if z not in I)
            lo=dot(L,rows[o]);go=dot(G,rows[o])
            assert lo>0
            G=primitive([lo*x-(go+abs(go)+1)*y for x,y in zip(G,L)])
            assert dot(G,rows[old])>0 and dot(G,rows[o])<0
            assert all(dot(G,rows[z])==0 for z in J)
            zbest=None;num=0;den=1;ties=0
            for z in range(N):
                if z in I:continue
                gg=dot(G,rows[z])
                if gg>=0:continue
                ll=dot(L,rows[z]);assert ll>0;ratios+=1
                if zbest is None or ll*den<num*(-gg):
                    zbest=z;num=ll;den=-gg;ties=1
                elif ll*den==num*(-gg):ties+=1
            assert zbest is not None and ties==1, ('nonsimplicial adjacent facet',ties)
            I2=tuple(sorted(J+(zbest,)))
            L2=primitive([den*x+num*y for x,y in zip(L,G)])
            assert I2 not in Fs # it would have registered this ridge already
            assert all(dot(L2,rows[z])==0 if z in I2 else dot(L2,rows[z])>0 for z in range(N))
            Fs[I2]=L2;queue.append(I2);reg(I2);pivots+=1
    assert all(len(v)==2 for v in R.values())
    for I,L in Fs.items():
        assert all(dot(L,rows[z])==0 if z in I else dot(L,rows[z])>0 for z in range(N))
        outside+=N-4
    return Fs,dict(start_search_tests=start_tests,facet_pivots=pivots,strict_outsider_checks=outside,
                   pivot_ratio_comparisons=ratios,closed_ridges=len(R))

from random import Random

from random import Random
def sg(x):return (x>0)-(x<0)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def mv(M,v):return tuple(dot(row,v) for row in M)
def invtranspose(M):
    (a,b),(c,d)=M;D=a*d-b*c;assert D>0
    return ((d/D,-c/D),(-b/D,a/D))
def ori(a,b,c):return cross(sub(b,a),sub(c,a))
def canon(S):
    j=S.index(min(S));return tuple(S[j:]+S[:j])
def hull(P):
    ss=sorted(P,key=lambda i:P[i]);lo=[];hi=[]
    assert len(set(P.values()))==len(P)
    for i in ss:
        while len(lo)>1 and ori(P[lo[-2]],P[lo[-1]],P[i])<=0:lo.pop()
        lo.append(i)
    for i in ss[::-1]:
        while len(hi)>1 and ori(P[hi[-2]],P[hi[-1]],P[i])<=0:hi.pop()
        hi.append(i)
    S=lo[:-1]+hi[:-1];assert len(S)==len(P)
    return S
def make_lex(m,sigma):
    N=2*m;C=6*(N+1)**3;H=(N+1)**2;R=1024*C+1
    t=[0]*N
    for r,i in enumerate(sigma):t[2*i]=2*r+1;t[2*i+1]=2*r+2
    P=[(F(v),F(v*v),F(H*R**z)) for z,v in enumerate(t)]
    out=[]
    for i in range(m):
        a,b=P[2*i:2*i+2];p=mul(F(1,2),add(a,b));d=sub(b,a)
        out.append(dict(X=p[2],Y=p[:2],V=(d[0]/d[2],d[1]/d[2]),u=(d[1]/d[0],F(-1)),path=(i,)))
    return out
def data(stock):
    m=len(stock);C={};w={};orders={};neg=0
    for i,a in enumerate(stock):
        for j,b in enumerate(stock):
            if i==j:continue
            g=b['X']-a['X'];assert g
            C[i,j]=mul(1/(g*g),sub(sub(b['Y'],a['Y']),mul(g,a['V'])))
            assert dot(a['u'],C[i,j])<0;neg+=1
    out=0;ori4=0
    for i,j in combinations(range(m),2):
        a,b=C[i,j];c,d=C[j,i];z=a*d-b*c;assert z
        w[i,j]=w[j,i]=((d-b)/z,(a-c)/z)
        for r,s in [(i,j),(j,i)]:
            assert dot(w[i,j],C[r,s])==1
            for l in range(m):
                if l in (i,j):continue
                assert dot(w[i,j],C[r,l])<1;out+=1
        A=stock[i];B=stock[j]
        rows=[[F(1),*A['Y'],A['X']],[F(0),*A['V'],F(1)],
              [F(1),*B['Y'],B['X']],[F(0),*B['V'],F(1)]]
        assert detfrac(rows)>0;ori4+=1
    for i in range(m):
        PP={j:C[i,j] for j in range(m) if j!=i};PP[i]=(F(0),F(0))
        orders[i]=hull(PP)
    return C,w,orders,dict(macros=m,pair_systems=m*(m-1)//2,paired_ref_outsiders=out,recession_checks=neg,positive_orientations=ori4)

def local_heights(xs,g,offset):
    vals=[F(0)]
    for b in range(1,len(xs)):
        slope=(b-1+offset)//g
        vals.append(vals[-1]+slope*(xs[b]-xs[b-1]))
    return vals
def local_bank(W,k,mode,seed):
    R=Random(seed);xs=[F(b*b+3*b,3)+F(b%3,14) for b in range(1,k+1)]
    if mode=='two-rich':
        a,b=next((a,b) for a,b in combinations(W,2) if cross(a,b))
        d=cross(a,b);f=local_heights(xs,4,0);g=local_heights(xs,5,2)
        B=[]
        for x,y,z in zip(xs,f,g):
            u=x*x-y;v=x*x-z
            B.append(((u*b[1]-v*a[1])/d,(-u*b[0]+v*a[0])/d))
        for x,y,z,q in zip(xs,f,g,B):
            assert x*x-dot(a,q)==y and x*x-dot(b,q)==z
    else:
        a=W[seed%len(W)];F0=local_heights(xs,3,1);B=[]
        # One large exact tie bank, arbitrary transversal coefficients.
        for x,y in zip(xs,F0):
            e=F(R.randrange(-20,21))
            if a[1]:B.append((e,(x*x-y-a[0]*e)/a[1]))
            else:B.append(((x*x-y)/a[0],e))
    return xs,B
def audit(W,xs,B,case):
    k=len(xs);m=len(W)
    hs=[[x*x-dot(w,v) for x,v in zip(xs,B)] for w in W]
    ties={};blocks=[];perstate=[];triplecheck=0;lineviol=0;allpairs=0
    for wrow,h in enumerate(hs):
        seen={}
        for a,b in combinations(range(k),2):
            slope=(h[b]-h[a])/(xs[b]-xs[a]);const=h[a]-slope*xs[a]
            dif=[h[t]-slope*xs[t]-const for t in range(k)]
            allpairs+=1
            if min(dif)<0:continue
            S=tuple(t for t in range(k) if dif[t]==0)
            if len(S)>=3:seen[S]=(slope,const,dif)
        intervals=sorted((S[0],S[-1]) for S in seen)
        assert all(a[1]<=b[0] for a,b in zip(intervals,intervals[1:]))
        q=len(set(t for S in seen for t in S));Ts=[]
        for S,(sl,c,dif) in seen.items():
            blocks.append((wrow,S,sl,c,dif))
            Ts.extend((a,b,c) for a,b,c in zip(S,S[1:],S[2:]))
        assert len(Ts)==len(set(Ts)) and len(Ts)*3>=q
        span=sum(c-a for a,b,c in Ts);assert span<=2*(k-1)
        perstate.append((q,Ts,span))
    for a,b,c in combinations(range(k),3):
        count=0
        for h in hs:
            z=(h[b]-h[a])*(xs[c]-xs[a])-(h[c]-h[a])*(xs[b]-xs[a])
            if not z:count+=1
            triplecheck+=1
        assert count<=2
        if count:ties[a,b,c]=count
    thresholdchecks=0
    for t in sorted(set(q for q,Ts,s in perstate if q)):
        de=F(t,k); L=12/de
        many=[Ts for q,Ts,s in perstate if q>=t]
        small=[]
        for Ts in many:
            tt=[T for T in Ts if T[2]-T[0]<=L];assert F(len(tt))>=F(t,6)
            small.extend(tt)
        assert all(small.count(T)<=2 for T in set(small))
        assert len(small)<=2*sum(c-a<=L for a,b,c in combinations(range(k),3))
        thresholdchecks+=1
    pairtests=0;maxrich={}
    for r in range(3,k+1):
        counts={}
        for wi,S,sl,c,dif in blocks:
            if len(S)>=r:
                for pair in combinations(S,2):counts[pair]=counts.get(pair,0)+1
        maxlam=max(counts.values(),default=0)
        assert maxlam*(r-2)<=2*(k-2)
        pairtests+=len(counts)
        if counts:maxrich[str(r)]=maxlam
    mins=[v for wi,S,sl,c,dif in blocks for v in dif if v>0]
    tau=min(mins)/2 if mins else F(1)
    scale=F(1);largest=max(dot(v,v) for v in B)
    while scale*scale*largest>=tau:scale/=2
    signs=0;inside=0;radii=0
    for wi,S,sl,c,dif in blocks:
        w=W[wi]
        center=(sl/2,w[0]/(2*scale),w[1]/(2*scale))
        R2=dot(center,center)+c+tau;assert R2>0;radii+=1
        for j,x in enumerate(xs):
            p=(x,scale*B[j][0],scale*B[j][1]);v=dot(sub(p,center),sub(p,center))-R2
            assert v==dif[j]+scale*scale*dot(B[j],B[j])-tau
            assert v<0 if j in S else v>0
            signs+=1;inside+=j in S
    print(json.dumps(dict(case=case,labels=k,normal_states=m,weak_pair_candidate_checks=allpairs,
        exact_triple_state_checks=triplecheck,tied_unique_triples=len(ties),max_triple_state_count=max(ties.values(),default=0),
        rich_blocks=len(blocks),total_tie_labels=sum(q for q,Ts,s in perstate),max_tie_labels=max(q for q,Ts,s in perstate),
        short_span_threshold_checks=thresholdchecks,rich_pair_codegree_checks=pairtests,positive_metric_radii=radii,
        actual_ball_signs=signs,actual_hits=inside,scale_denominator_bits=scale.denominator.bit_length(),max_codegree=maxrich),
        sort_keys=True),flush=True)
for m,seed,k in [(6,81,20),(9,82,25),(14,83,31)]:
    sig=list(range(m));Random(seed).shuffle(sig);M=make_lex(m,sig);C,w,orders,stats=data(M)
    i=seed%m;W=[w[i,j] for j in range(m) if j!=i]
    for a,b,c in combinations(W,3):assert ori(a,b,c)
    for mode in ['two-rich','one-rich-random']:
        xs,B=local_bank(W,k,mode,seed)
        audit(W,xs,B,str(m)+'-'+mode)
        J=list(range(0,k,2));audit(W,[xs[j] for j in J],[B[j] for j in J],str(m)+'-'+mode+'-induced')
