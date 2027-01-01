"""Exact independent projected-facet multiplicity and weighted cap-flip control."""
from itertools import combinations
import json
seed=19270101
checks=stocks=n2=n13=facet_queries=trace_checks=changed=improved=worsened=jstar=trace_diffs=0

def rand(k):
    global seed
    seed=(1664525*seed+1013904223)&((1<<32)-1)
    return seed%k
def ck(x):
    global checks
    assert x, checks
    checks+=1
def area(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cir(P,I):
    return [(-1)**j*area(*(P[y] for y in I if y!=x)) for j,x in enumerate(I)]
def projection(n):
    p=[]
    while len(p)<n:
        q=(100*(rand(41)-20),100*(rand(41)-20))
        if q in p or any(area(p[i],p[j],q)==0 for i,j in combinations(range(len(p)),2)): continue
        p.append(q)
    return p
def depths(P,Z):
    ret=[]
    for I in combinations(range(len(P)),3):
        i,j,k=I; A=area(P[i],P[j],P[k]); below=mask=0
        for h in range(len(P)):
            if h in I: continue
            f=Z[i]*area(P[h],P[j],P[k])+Z[j]*area(P[i],P[h],P[k])+Z[k]*area(P[i],P[j],P[h])-Z[h]*A
            ck(f!=0)
            if f*A>0: below+=1; mask|=1<<h
        ret.append((I,below,mask,A))
    return ret
def contains(P,I,x):
    a,b,c=[P[i] for i in I]; A=area(a,b,c)
    return area(a,b,x)*A>0 and area(b,c,x)*A>0 and area(c,a,x)*A>0
def facets(P,T,X):
    global facet_queries
    n=len(P); edge=[[[0]*n for _ in P] for _ in range(n-2)]; areas=[0]*(n-2)
    for (i,j,k),below,mask,A in T:
        if A<0: j,k=k,j
        for a,b in [(i,j),(j,k),(k,i)]: edge[below][a][b]+=1; edge[below][b][a]-=1
        areas[below]+=abs(A)
    for j in range(n-2):
        for a,b in combinations(range(n),2):
            R=sum(k not in (a,b) and area(P[a],P[b],p)<0 for k,p in enumerate(P))
            ck(edge[j][a][b]==int(R<=j)-int(n-2-R<=j))
    for x in X:
        M=[0]*(n-2)
        for I,below,mask,A in T:
            if contains(P,I,x): M[below]+=1
        B=[sum(k!=i and area(x,p,q)<0 for k,q in enumerate(P)) for i,p in enumerate(P)]
        for j in range(n-2):
            ck(M[j]==(j+2)*(j+1)//2-sum(max(0,j-b+1) for b in B)); facet_queries+=1
    return areas
def traces(P,Z,T):
    global trace_checks
    n=len(P); S=set()
    # All strict cap traces independently generated from the eight adjacent
    # cells of every actual triple-plane vertex.
    for I,below,mask,A in T:
        for s in range(8): S.add(mask|sum(1<<x for j,x in enumerate(I) if s>>j&1))
    # Independently compare all 2^n label patterns to the signed-circuit
    # criterion from Helly in the three-parameter plane space.
    forbidden=[]
    for I in combinations(range(n),4):
        l=cir(P,I); D=-dot(l,[Z[i] for i in I]); ck(D!=0)
        plus=sum(1<<i for i,x in zip(I,l) if x>0); im=sum(1<<i for i in I)
        forbidden.append((im,im^plus if D>0 else plus))
    for m in range(1<<n):
        ck((m in S)==not_any(m,forbidden)); trace_checks+=1
    return S
def not_any(m,forbidden): return not any((m&im)==bad for im,bad in forbidden)
def md(S,w):
    n=len(w); M=[[10**9]*n for _ in w]
    for m in S:
        L=[i for i in range(n) if m>>i&1]; v=sum(w[i] for i in L)
        for i,j in combinations(L,2): M[i][j]=min(M[i][j],v)
    return M

for n in range(5,11):
    for rep in range(12):
        P=projection(n); I0=(0,1,2,3); L=cir(P,I0)
        pos=[i for i,x in zip(I0,L) if x>0]; neg=[i for i,x in zip(I0,L) if x<0]
        mut=pos[0] if len(pos)==1 else neg[0] if len(neg)==1 else 0; is13=len(pos)!=2
        if is13: n13+=1
        else: n2+=1
        C=[(I,cir(P,I)) for I in combinations(range(n),4)]
        while True:
            Z0=[0 if i<4 else rand(81)-40 for i in range(n)]
            if all(Z0[4:]) and all(dot(l,[Z0[i] for i in I])!=0 for I,l in C[1:]): break
        M=1+max(abs(l[I.index(mut)]) for I,l in C if mut in I)
        Z0=[z*M for z in Z0]; Zb=[z+int(i==mut) for i,z in enumerate(Z0)]; Za=[z-int(i==mut) for i,z in enumerate(Z0)]
        S0=sum(1<<i for i,z in enumerate(Z0) if z<0)
        D=-dot(L,[Zb[i] for i in I0]); A,B=(pos,neg) if D>0 else (neg,pos)
        Am=sum(1<<i for i in A); Bm=sum(1<<i for i in B)
        Tb=depths(P,Zb); Ta=depths(P,Za); Sb=traces(P,Zb,Tb); Sa=traces(P,Za,Ta)
        for m in Sb-Sa: ck(m==(S0|Am)); trace_diffs+=1
        for m in Sa-Sb: ck(m==(S0|Bm)); trace_diffs+=1
        for m in range(16):
            if m not in (Am,Bm): ck((S0|m) in Sb and (S0|m) in Sa)
        w=[1+rand(13) for i in range(n)]; db=md(Sb,w); da=md(Sa,w)
        for i,j in combinations(range(n),2):
            v=da[i][j]-db[i][j]; mask=(1<<i)|(1<<j)
            if is13:
                ck(v<=0)
                if v:
                    ck((mask&(1<<mut))!=0 and (mask&S0)!=0); ck(-v<=min(w[i] for i in A)); improved+=1
            elif mask==Am:
                ck(0<=v<=min(w[i] for i in B)); worsened+=int(v>0)
            elif mask==Bm:
                ck(0<=-v<=min(w[i] for i in A)); improved+=int(v<0)
            else: ck(v==0)
            changed+=int(v!=0)
        X=[]
        while len(X)<8:
            x=(rand(4201)-2100,rand(4201)-2100)
            if all(area(P[i],P[j],x)!=0 for i,j in combinations(range(n),2)): X.append(x)
        Ab=facets(P,Tb,X); Aa=facets(P,Ta,X); ck(Ab==Aa)
        Zc=[(p[0]**2+p[1]**2)*1000000+(i+1)**3 for i,p in enumerate(P)]
        if all(dot(l,[Zc[i] for i in I])!=0 for I,l in C):
            Tc=depths(P,Zc); Ac=facets(P,Tc,X); ck(Ab==Ac)
            for i in range(n):
                others=[k for k in range(n) if k!=i]
                dep=min(sum(h!=k and area(P[i],P[k],P[h])<0 for h in others) for k in others)
                if not dep: continue
                probes=[]
                for k in others:
                    v=(P[k][0]-P[i][0],P[k][1]-P[i][1])
                    q=(P[i][0]+v[0]*10000000-v[1],P[i][1]+v[1]*10000000+v[0])
                    if all(area(P[i],P[h],q)!=0 for h in others): probes.append(q)
                for j in range(dep):
                    for q in probes:
                        m=0
                        for I,below,mask,A in Tc:
                            if below!=j or i not in I: continue
                            u,v=[k for k in I if k!=i]
                            if area(P[i],P[u],P[v])<0: u,v=v,u
                            if area(P[i],P[u],q)>0 and area(P[i],q,P[v])>0: m+=1
                        ck(m==j+1); jstar+=1
        stocks+=1
print(json.dumps(dict(checks=checks,stocks=stocks,flips=stocks,radon22=n2,radon31=n13,
facet_queries=facet_queries,trace_checks=trace_checks,changed_depths=changed,improved=improved,
worsened=worsened,trace_diffs=trace_diffs,star_angular_checks=jstar),sort_keys=True))
