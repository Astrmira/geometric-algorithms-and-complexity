#!/usr/bin/env python3
from fractions import Fraction as Q, Fraction
from itertools import combinations
from math import ceil
from random import Random
import json

def orient(p,q,r):
    return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])

def gp(P):
    return all(orient(*z) for z in combinations(P,3))

def slope(P,i,j):
    return Q(P[j][1]-P[i][1],P[j][0]-P[i][0])

def hinge(P,E,F):
 X=E[:];Y=F[:];G=set();S={}
 for i,j in sorted(combinations(range(len(P)),2),key=lambda z:-slope(P,*z)):
  X[i]=min(X[i],X[j]-1);Y[j]=min(Y[j],Y[i]-1)
  S[i,j]=(X[i],X[j],Y[i],Y[j])
  assert X[i]>=0 and Y[j]>=0
  if (X[i],Y[i],X[j],Y[j])==(0,1,1,0):G.add((i,j))
 return G,X,Y,S

def ranks_dp(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     o=orient(P[h],P[i],P[j])
     if o>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if o<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C

def pos_ranks(P,I):
 X={i:0 for i in I};Y=X.copy()
 edges=[(i,j) for i,j in combinations(I,2) if slope(P,i,j)>0]
 for i,j in sorted(edges,key=lambda z:slope(P,*z)):
  X[j]=max(X[j],X[i]+1);Y[i]=max(Y[i],Y[j]+1)
 return X,Y

def positive_min(P):
 c=[slope(P,i,j) for i,j in combinations(range(len(P)),2) if P[i][1]<P[j][1]]
 return min(c) if c else Fraction(1)

def place_right(L,R):
 # all positive cross slopes strictly below all child positive slopes
 threshold=min(positive_min(L),positive_min(R));spread=max(y for x,y in L+R)-min(y for x,y in L+R)
 gap=ceil(Fraction(spread,1)/threshold)+1
 shift=L[-1][0]+gap-R[0][0]
 Q=L+[(x+shift,y) for x,y in R]
 assert all(slope(Q,i,j)<threshold for i in range(len(L)) for j in range(len(L),len(Q)) if Q[i][1]<Q[j][1])
 return Q

def anchor_preserve_y(old):
 assert all(isinstance(x,int) and isinstance(y,int) for x,y in old)
 span=old[-1][0]-old[0][0];H=max(y for x,y in old)+1
 R=10*(H-min(y for x,y in old)+1)*(span+1)+1
 P=[(old[0][0]-R,H)]+old+[(old[-1][0]+R,H)]
 ay=max(abs(y) for x,y in P);den=100*(1+ay)**4+1
 P=[(x*den+y*y,y) for x,y in P]
 N=len(P);assert gp(P)
 assert [y for x,y in P[1:-1]]==[y for x,y in old]
 delta=min(abs(slope(P,i,j)) for i,j in combinations(range(1,N-1),2))
 assert delta>0
 for i in range(1,N-1):
  assert -delta<slope(P,0,i)<0<slope(P,i,N-1)<delta and orient(P[0],P[-1],P[i])<0
 return P

def p2(k):return 1<<(k-1).bit_length()
stats={s:0 for s in ("graphs","old_vertices","hinge_edges","natural_runs","complete_runs","noncomplete_runs",
                     "safe_endpoint_checks","local_rank_checks","join_increment_checks","native_pairs",
                     "max_fee","max_n","power2_padding","prescribed_y_checks","star_forest_exact",
                     "disjoint_complete_cap")}

def balanced(Y):
    if len(Y)==1:return [(0,Y[0])]
    h=len(Y)//2
    return place_right(balanced(Y[:h]),balanced(Y[h:]))
def localcheck(P,O):
    I=list(range(len(P)));A=[i for i,v in enumerate(O) if v[0]=='A'];B=[i for i,v in enumerate(O) if v[0]=='B']
    X,Y=pos_ranks(P,I);XA,YA=pos_ranks(P,A);XB,YB=pos_ranks(P,B);XA.update(XB);YA.update(YB)
    assert X==XA and Y==YA
    for S in (A,B):assert sum(Q(1,2**(X[i]+Y[i])) for i in S)==1
    stats["local_rank_checks"]+=len(P)
    return X,Y
def merge(L,Ln,R,Rn):
    Xl,Yl=pos_ranks(L,list(range(len(L))));Xr,Yr=pos_ranks(R,list(range(len(R))))
    P=place_right(L,R);Z=Ln+Rn;X,Y=localcheck(P,Z)
    for i in range(len(L)):assert (X[i],Y[i])==(Xl[i],Yl[i]+1)
    for j in range(len(R)):assert (X[len(L)+j],Y[len(L)+j])==(Xr[j]+1,Yr[j])
    stats["join_increment_checks"]+=len(P)
    return P,Z

def setup(L,R,l,Yvals,kind="general"):
    m=len(L);n=m+l
    O=sorted([("A",i) for i in range(m)]+[("B",j) for j in range(l)],
             key=lambda v:(L[v[1]],0,v[1]) if v[0]=='A' else (v[1],1,v[1]))
    O2=sorted(O,key=lambda v:(R[v[1]],1,v[1]) if v[0]=='A' else (v[1],0,v[1]))
    Y=dict(zip(O2,Yvals));idx={v:i+1 for i,v in enumerate(O)}
    G={(idx["A",i],idx["B",j]) for i in range(m) for j in range(L[i],R[i]+1)}
    assert all(i<j for i,j in G)
    pieces=[];names=[];caps=[];cs=sorted(set(L))+[l]
    for aa,bb in zip(cs,cs[1:]):
        AA=[('A',i) for i in range(m) if L[i]==aa];BB=[('B',j) for j in range(aa,bb)]
        a,b=len(AA),len(BB);assert a and b
        assert R[AA[-1][1]]>=bb-1
        ua=sum(R[i]<bb-1 for _,i in AA)
        ub=bb-1-R[AA[0][1]] if R[AA[0][1]]<bb-1 else 0
        assert (ua==0)==(ub==0)
        ya=[Y[v] for v in AA];yb=[Y[v] for v in BB]
        if ua==0:
            A=balanced(ya);B=balanced(yb);W=p2(max(a,b))
            stats["complete_runs"]+=1
        else:
            assert 0<ua<a and 0<ub<b
            ka=max(a//2,ua);kb=min(b//2,b-ub)
            assert 1<=ka<a and 1<=kb<b
            A=place_right(balanced(ya[:ka]),balanced(ya[ka:]))
            B=place_right(balanced(yb[:kb]),balanced(yb[kb:]))
            W=2*p2(max((a+1)//2,(b+1)//2,ua,ub))
            # Independent endpoint DP: every maximal A cap ends SAFE,
            # every maximal B cup starts SAFE (including zero ranks).
            U,C=ranks_dp(A)
            for i in range(ua):
                for j in range(i,ua):
                    assert C[i][j]<max(C[i]);stats["safe_endpoint_checks"]+=1
            U,C=ranks_dp(B)
            for j in range(b-ub,b):
                for i in range(b-ub,j+1):
                    assert U[i][j]<max(U[k][j] for k in range(b))
                    stats["safe_endpoint_checks"]+=1
            stats["noncomplete_runs"]+=1
        P=place_right(A,B);V=AA+BB;X,Yp=localcheck(P,V)
        assert all(1<<(X[i]+Yp[i])<=W for i in range(a+b))
        assert W<4*(a+b)
        pieces.append(P);names.append(V);caps.append(W);stats["natural_runs"]+=1

    end=0;cells=[]
    for W in caps:
        start=((end+W-1)//W)*W
        cells.append((start,start+W));end=start+W
    Bcap=p2(end)
    assert end<2*sum(caps)<8*n
    stats["power2_padding"]+=Bcap-sum(caps)
    def tree(lo,hi,I):
        if len(I)==1:return pieces[I[0]],names[I[0]]
        mid=(lo+hi)//2
        L=[];R=[]
        for i in I:
            a,b=cells[i]
            if b<=mid:L.append(i)
            elif a>=mid:R.append(i)
            else:raise AssertionError("dyadic overlap")
        if not L:return tree(mid,hi,R)
        if not R:return tree(lo,mid,L)
        A,Z=tree(lo,mid,L);B,V=tree(mid,hi,R)
        return merge(A,Z,B,V)
    old,Z=tree(0,Bcap,list(range(len(cells))))
    assert Z==O and [y for x,y in old]==[Y[v] for v in O]
    stats["prescribed_y_checks"]+=n
    P=anchor_preserve_y(old)
    I=list(range(1,n+1));A=[i for i in I if O[i-1][0]=='A'];B=[i for i in I if O[i-1][0]=='B']
    assert {(i,j) for i,j in combinations(I,2) if P[i][1]>P[j][1]}==G
    X,Yp=pos_ranks(P,I)
    E=[0]+[1+X[i]+(i in B) for i in I]+[2]
    F=[2]+[1+Yp[i]+(i in A) for i in I]+[0]
    t=[e+f-2 for e,f in zip(E,F)]
    assert max(t)<=Bcap.bit_length()
    assert sum(Q(1,2**z) for z in t)==3
    assert sum(Q(1,2**t[i]) for i in A)==sum(Q(1,2**t[i]) for i in B)==Q(1,2)
    H,r,s,_=hinge(P,E,F);assert H==G
    if n<=26:
        U,C=ranks_dp(P);N=len(P)
        assert U[0][-1]+C[0][-1]==3
        assert all(E[i]>=max(U[j][i] for j in range(N)) and F[i]>=max(C[i]) for i in range(N))
        assert all(F[i]+E[j]>=1+U[i][j]+C[i][j] for i,j in combinations(range(N),2))
        stats["native_pairs"]+=N*(N-1)//2
    if kind=="stars":
        assert all(W==p2(max(sum(v[0]=='A' for v in Z),sum(v[0]=='B' for v in Z)))
                   for W,Z in zip(caps,names))
        assert end==sum(caps) and max(t)==p2(sum(caps)).bit_length()
        stats["star_forest_exact"]+=1
    if kind=="complete_components":
        assert end==sum(caps)
        stats["disjoint_complete_cap"]+=1
    stats["graphs"]+=1;stats["old_vertices"]+=n;stats["hinge_edges"]+=len(G)
    stats["max_fee"]=max(stats["max_fee"],max(t));stats["max_n"]=max(stats["max_n"],n)
    return {"n":n,"runs":len(caps),"capacities":caps,"aligned_end":end,
            "cap_fee":Bcap.bit_length(),"actual_fee":max(t)}

def components(S,rng,kind):
    S=sorted(S,key=lambda ab:-p2(max(ab)))
    L=[];R=[];n=0
    for a,b in S:L.extend([n]*a);R.extend([n+b-1]*a);n+=b
    return setup(L,R,n,sorted(rng.sample(range(-100000,100001),len(L)+n)),kind)
def main():
    rng=Random(282011)
    controls=[]
    for z in range(220):
        while True:
            m=rng.randrange(1,16);n=rng.randrange(1,16)
            L=sorted(rng.randrange(n) for _ in range(m));R=sorted(rng.randrange(n) for _ in range(m))
            L[0]=0;R[-1]=n-1;R=[max(a,b) for a,b in zip(L,R)]
            if all(L[i+1]<=R[i]+1 for i in range(m-1)):break
        y=[rng.randrange(-1000,1001)]
        for i in range(m+n-1):y.append(y[-1]+rng.randrange(1,1001)*2**rng.randrange(7))
        setup(L,R,n,y)
    for m,n in ((1,1),(20,25),(100,2),(2,100),(48,49)):
        controls.append(setup([0]*m,[n-1]*m,n,list(range(m+n))))
    # Huge unsafe prefix/suffix and large generalized Ferrers runs.
    for a,b in ((9,17),(16,12),(34,5),(5,34),(63,31)):
        controls.append(setup([0]*a,[0]*(a-1)+[b-1],b,list(range(a+b))))
    for z in range(60):
        S=[(1,rng.randrange(1,11)) if rng.randrange(2) else (rng.randrange(1,11),1)
            for _ in range(rng.randrange(1,8))]
        components(S,rng,"stars")
    controls.append(components([(1,3),(5,1)],rng,"stars"))
    for z in range(20):
        S=[(rng.randrange(1,9),rng.randrange(1,9)) for _ in range(rng.randrange(1,5))]
        components(S,rng,"complete_components")
    print(json.dumps({"stats":stats,"controls":controls},indent=2,sort_keys=True))
if __name__=="__main__":main()
