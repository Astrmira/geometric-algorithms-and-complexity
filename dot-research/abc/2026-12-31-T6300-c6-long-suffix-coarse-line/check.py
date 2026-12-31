from fractions import Fraction as F
from itertools import product,combinations,permutations
from math import gcd,comb
from collections import defaultdict
import random,json
K=6; theta=(1,11,128,1802,25013,350183)
f=(2,23,257,3203,45007,650011)
assert len({F(theta[b]-theta[a],theta[c]-theta[a]) for a,b,c in permutations(range(K),3)})==K*(K-1)*(K-2)
def keyline(a,b):
    x,y=a;u,v=b;A=y-v;B=u-x;C=-(A*x+B*y);g=gcd(gcd(abs(A),abs(B)),abs(C))
    z=(A//g,B//g,C//g)
    return tuple(-q for q in z) if next(v for v in z if v)<0 else z
def V(x,y):return (F(x),F(y),F(x*x),F(x*y),F(y*y))
def Apoint(x,y,u):return (F(x),y+u,F(x*x),x*(y+u),y*y+2*u*y)
def square_score(x,h,b): # (y - h*x-b)^2
    return (b*b,2*h*b,-2*b,h*h,-2*h,F(1))
def value(q,p):return q[0]+sum(x*y for x,y in zip(q[1:],p))
def check(H):
    W=list(product(range(K),repeat=H));n=len(W)
    cs=[tuple(w.count(j) for j in range(K)) for w in W];X=[sum(theta[j] for j in w) for w in W]
    XX=sorted(set(X));assert len(XX)==comb(H+K-1,K-1)
    assert len({x:c for x,c in zip(X,cs)})==len(set(cs))
    rng=random.Random(112+H)
    for repeat in range(10):
        v=tuple(rng.randrange(100,100000000) for _ in range(H));Yraw=[sum(v[i]*theta[j] for i,j in enumerate(w)) for w in W];P=list(zip(X,Yraw))
        if len(set(P))<n:continue
        lines=defaultdict(set)
        for i,j in combinations(range(n),2):lines[keyline(P[i],P[j])].update((i,j))
        rich=[];vertical=0;ok=True
        for (a,b,c),ids in lines.items():
            if not b:
                if len(ids)>=3:vertical+=1
                assert len({cs[i] for i in ids})==1
            elif len(ids)>=3:
                ids=sorted(ids,key=lambda i:X[i]);S=tuple(j for j in range(H) if W[ids[0]][j]!=W[ids[-1]][j])
                if len(ids)!=K or not S or any(not all(W[i][j]==l for j in S) for l,i in enumerate(ids)) or any(W[i][j]!=W[ids[0]][j] for i in ids for j in range(H) if j not in S):
                    ok=False;break
                rich.append((a,b,c,ids))
        if ok:break
    else:raise AssertionError("macro stock genericity")
    assert len(rich)==(K+1)**H-K**H
    DX=XX[-1]-XX[0];G=201*(DX+1);g=F(1,G)
    # Choose a uniform *integer* denominator larger than every rational bound.
    bound=max([abs(y) for y in Yraw]+[abs(F(-a*x-c,b)) for a,b,c,_ in rich for x in XX])
    D=int(10*G*bound)+1;Y=[F(y,D) for y in Yraw];assert max(map(abs,Y))<g/10
    Ub=[sum(f[j] for j in w) for w in W];assert len(set(Ub))==len(XX)
    DU=1+max(10*G*max(Ub),2*max(Ub)*D*max(abs(b) for a,b,c,_ in rich))
    U=[F(u,DU) for u in Ub];assert 0<min(U)<=max(U)<g/10
    M=DX+8 # all tested slopes -1,0,+1 and intercepts fit the physical stock
    checks=defaultdict(int);allscore=0;zeros=0
    for a,b,c,ids in rich:
        h=F(-a,b*D);l=F(-c,b*D);S=set(ids)
        R=[y-h*x-l for x,y in zip(X,Y)]
        assert all((r==0 if i in S else abs(r)>2*U[i]) for i,r in enumerate(R))
        assert all(abs(h*x+l)<g/10 for x in XX)
        # All t-differences outside 0 for originals and guards are strict:
        # |integer+r|>3/4 and |2u|<1/4. Direct sign checks at -1,0,+1.
        for i,(x,r,u) in enumerate(zip(X,R,U)):
            for z in (-1,0,1):
                s=(z+r)*(z+r+2*u);assert (s==0 if i in S and z==0 else s>0)
                checks['relative_original_signs']+=1
                zeros+=(s==0)
        for x in XX:
            for v1 in (-1,1):
                for z in (-1,0,1):
                    r=z+v1*g-h*x-l;assert r!=0
                    checks['relative_sparse_guard_signs']+=1
        # Literal five-coordinate scores for nonhorizontal as well as horizontal coarse lines.
        for slope in (-1,0,1):
            I=4-slope*XX[0]+(DX if slope<0 else 0)
            q=square_score(0,h+slope,l+I)
            actual_coarse=[]
            for i in ids:
                x,y,u=X[i],Y[i],U[i];t=slope*x+I;assert 1<=t<=M
                p=Apoint(x,t+y,u);assert value(q,p)==0
                for z in (-1,1):
                    assert value(q,Apoint(x,t+z+y,u))>0
                    assert value(q,V(x,t+z*g))>0
                    checks['actual_neighbor_scores']+=2
                m=t+y+u;dm=m-(t-g);dp=(t+g)-m
                assert F(4,5)*g<dm<F(6,5)*g and F(4,5)*g<dp<F(6,5)*g
                deriv=2*m+q[2]+q[4]*x
                assert abs(deriv)<F(5,4)*g and abs(2*t+q[2]+q[4]*x)<2*g
                # Both exact physical auxiliary inequalities and the weighted cancellation.
                sm=value(q,V(x,t-g));sp=value(q,V(x,t+g))
                assert sm==u*u-dm*deriv+dm*dm and sp==u*u+dp*deriv+dp*dp
                assert (dp*sm+dm*sp)/(dp+dm)==u*u+dm*dp
                checks['actual_weighted_derivative_controls']+=1
                actual_coarse.append((x,t))
            for (x,t),(x1,t1),(x2,t2) in combinations(actual_coarse,3):
                assert (x1-x)*(t2-t)-(x2-x)*(t1-t)==0
                checks['exact_coarse_determinants']+=1
            checks['coarse_supports']+=1
    # A genuine two-contact same-column support: two neighboring physical mean ordinates.
    for X0 in XX:
        ii=sorted([i for i,x in enumerate(X) if x==X0],key=lambda i:Y[i])
        if len(ii)<2:continue
        i,j=ii[len(ii)//2-1:len(ii)//2+1];u0=U[i];assert U[i]==U[j]
        t0=(M+1)//2;m0=t0+Y[i]+u0;m1=t0+Y[j]+u0;o=(m0+m1)/2;d=(m1-m0)/2
        q=(o*o+u0*u0-d*d+X0*X0,-2*X0,-2*o,F(1),F(0),F(1))
        for z in (-1,0,1):
            for a0,(x,y,u) in enumerate(zip(X,Y,U)):
                p=Apoint(x,t0+z+y,u);s=value(q,p)
                assert (s==0 if z==0 and a0 in (i,j) else s>0)
                checks['actual_same_column_pair_original_scores']+=1
            for x in XX:
                for t1 in (-1,1):
                    assert value(q,V(x,t0+z+t1*g))>0
                    checks['actual_same_column_pair_guard_scores']+=1
        # For farther integer layers |mean-o|>1/2, and all other columns have |X-X0|>=1.
        assert d<g/10 and max(U)<g/10
        checks['same_column_pair_supports']+=1
        q0=(F(X0*X0),F(-2*X0),F(0),F(1),F(0),F(0))
        for x,y,u in zip(X,Y,U):
            for t in (1,M):
                assert (value(q0,Apoint(x,t+y,u))==0 if x==X0 else value(q0,Apoint(x,t+y,u))>0)
                checks['zero_curvature_full_column_scores']+=1
    print(json.dumps(dict(H=H,macros=n,abscissas=len(XX),width=DX,G=G,suffixes=M,designated_lines=len(rich),vertical_rich_lines=vertical,represented_original_labels=n*M,represented_sparse_auxiliaries=2*len(XX)*M,**checks),sort_keys=True))
for H in (2,3):check(H)
