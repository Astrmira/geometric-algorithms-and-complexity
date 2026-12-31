from itertools import combinations, permutations
from functools import lru_cache
from collections import defaultdict

N=8; E=list(combinations(range(N),2)); EN={e:i for i,e in enumerate(E)}; T=sorted(combinations(range(N),3),key=lambda t:(t[2],t[0])); TN={t:i for i,t in enumerate(T)}; Q=tuple(combinations(range(N),4)); C=28 # constant zero angle

def parity(t):return (-1)**sum(a>b for a,b in combinations(t,2))
def ori(code,t):return (1 if code>>TN[tuple(sorted(t))]&1 else -1)*parity(t)
def cross_edges(code,q):
    a,b,c,d=q
    for x,y in [((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]:
        if ori(code,x+(y[0],))*ori(code,x+(y[1],))<0 and ori(code,y+(x[0],))*ori(code,y+(x[1],))<0:return x,y
    return None
@lru_cache(None)
def determinants(code):
    g=defaultdict(list);A=[]
    for q in Q:
        r=cross_edges(code,q)
        if r is not None:
            x,y=r;g[x].append(y);g[y].append(x);A.append((q,x,y))
    col={}
    for e in g:
        if e in col:continue
        assert not col # all seven necessary eight-point charts have one component
        col[e]=0;stack=[e]
        while stack:
            u=stack.pop()
            for v in g[u]:
                if v in col:assert col[v]!=col[u]
                else:col[v]=1-col[u];stack.append(v)
    dx={};dy={}
    for q,e,f in A:
        if col[e]:e,f=f,e
        w=e+f;sg=ori(code,e+(f[0],));dx[q]=-sg*parity(w);dy[q]=sg*parity(w)
    for q in Q:
        if q in dx:continue
        inside=[]
        for d in q:
            a,b,c=(x for x in q if x!=d);z=ori(code,(a,b,c))
            if all(ori(code,t)==z for t in ((a,b,d),(b,c,d),(c,a,d))):inside.append((a,b,c,d,z))
        assert len(inside)==1
        *w,z=inside[0];dx[q]=dy[q]=z*parity(w)
    return dx,dy,col

def gp_check(D,r):
 fail=[]
 for S in combinations(range(8),r-2):
    rem=[a for a in range(8) if a not in S]
    for a,b,c,d in combinations(rem,4):
      p=[D(S+(a,b))*D(S+(c,d)),-D(S+(a,c))*D(S+(b,d)),D(S+(a,d))*D(S+(b,c))]
      if min(p)==max(p):fail.append((S,a,b,c,d,p))
 return fail

W0=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
def det5(code,dx,dy):
 D5={}
 for T in combinations(range(8),5):
   vals=[]
   for S in combinations(T,3):
    a,b=[x for x in T if x not in S]
    u=dx(S+(a,))*dy(S+(b,));v=dx(S+(b,))*dy(S+(a,))
    if u!=v:vals.append(u*ori(code,S)*parity(S+(a,b)))
   assert len(set(vals))==1;D5[T]=vals[0]
 return D5
def threshold_order(code):
 X,Y,_=determinants(code)
 dx=lambda t:X[tuple(sorted(t))]*parity(t)
 dy=lambda t:Y[tuple(sorted(t))]*parity(t)
 D5=det5(code,dx,dy)
 Qs=[q for q in Q if cross_edges(code,q) is not None]
 A={q:set() for q in Qs}
 for p,q in combinations(Qs,2):
    S=tuple(sorted(set(p)&set(q)))
    if len(S)!=3:continue
    a=next(iter(set(p)-set(S)));b=next(iter(set(q)-set(S)))
    # A(p)*D_Y(q)-A(q)*D_Y(p) sign = ori(S)*D5(S,a,b).
    # r(p)-r(q)= -this / (D_Y(p)*D_Y(q)), with signs in same local row orders.
    sg=-ori(code,S)*D5[tuple(sorted(S+(a,b)))]*parity(S+(a,b))*dy(S+(a,))*dy(S+(b,))
    if sg<0:A[p].add(q)
    else:A[q].add(p)
 edges0=sum(map(len,A.values()))
 for k in Qs:
    for i in Qs:
      if k in A[i]:A[i]|=A[k]
 cyc=[i for i in Qs if i in A[i]]
 reverse={q:{p for p in Qs if q in A[p]} for q in Qs}
 return Qs,edges0,A,reverse,cyc

def schedule(code):
 X,Y,col=determinants(code);Q0=[q for q in Q if cross_edges(code,q) is not None]
 links={q:cross_edges(code,q) for q in Q0}
 old=sorted(e for e,k in col.items() if k==0);new=sorted(f for f,k in col.items() if k==1)
 avail={e:[] for e in old};qmap={}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   avail[e].append(f);qmap[e,f]=q
 match=[]
 def rec(i,S,cur):
   if i==len(old):match.append(cur);return
   e=old[i]
   for f in avail[e]:
     if f not in S:rec(i+1,S|{f},cur+[(e,f)])
 rec(0,set(),[]);assert len(match)==1
 M=match[0];em={e:qmap[e,f] for e,f in M};fm={f:qmap[e,f] for e,f in M}
 events=set(em.values());A={q:set() for q in Q0}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   if q not in events:A[em[e]].add(q);A[q].add(fm[f])
 def closure(A):
   for k in Q0:
    for i in Q0:
     if k in A[i]:A[i]|=A[k]
   assert all(q not in A[q] for q in Q0)
 closure(A)
 return Q0,events,A
def extent(Q,A):
 return sum(map(len,A.values())),[q for q in Q if not any(q in A[p] for p in Q)],[q for q in Q if not A[q]]

def Wall_orders(code):
 X,Y,_=determinants(code)
 dx=lambda t:X[tuple(sorted(t))]*parity(t)
 dy=lambda t:Y[tuple(sorted(t))]*parity(t)
 D5=det5(code,dx,dy)
 A={q:set() for q in Q}
 for p,q in combinations(Q,2):
   S=tuple(sorted(set(p)&set(q)))
   if len(S)!=3:continue
   a=next(iter(set(p)-set(S)));b=next(iter(set(q)-set(S)))
   sg=-ori(code,S)*D5[tuple(sorted(S+(a,b)))]*parity(S+(a,b))*dy(S+(a,))*dy(S+(b,))
   if sg<0:A[p].add(q)
   else:A[q].add(p)
 pos=[q for q in Q if X[q]!=Y[q]];neg=[q for q in Q if X[q]==Y[q]]
 for p in neg:A[p].update(pos)
 for k in Q:
   for p in Q:
    if k in A[p]:A[p]|=A[k]
 assert all(p not in A[p] for p in Q)
 return A

for i,w in enumerate(W0):
 X,Y,_=determinants(w)
 dx=lambda t:X[tuple(sorted(t))]*parity(t)
 dy=lambda t:Y[tuple(sorted(t))]*parity(t)
 D5=det5(w,dx,dy)
 assert len(D5)==56
 d5=lambda t:D5[tuple(sorted(t))]*parity(t)
 assert not gp_check(dx,4) and not gp_check(dy,4) and not gp_check(d5,5)
 Q0,Ev,A=schedule(w);old=extent(Q0,A)
 _,n,B,rev,cyc=threshold_order(w);assert not cyc
 raw=extent(Q0,B)
 for q in Q0:A[q]|=B[q]
 for k in Q0:
   for p in Q0:
     if k in A[p]:A[p]|=A[k]
 assert all(p not in A[p] for p in Q0)
 new=extent(Q0,A);WA=Wall_orders(w)
 assert raw[1:]==new[1:]==old[1:]
 assert {p:B[p]&Ev for p in Ev}.keys()=={p:A[p]&Ev for p in Ev}.keys()
 assert all(A[p]&Ev==B[p]&Ev for p in Ev)
 print('class',i,'D5',len(D5),'shared',n,'positive closure',raw[0],'old',old[0],'combined',new[0],'full closure',sum(map(len,WA.values())))

from fractions import Fraction as F
from math import sqrt
def det(M):
 M=[list(map(F,r)) for r in M];n=len(M);v=F(1)
 for j in range(n):
   i=next((i for i in range(j,n) if M[i][j]),None)
   if i is None:return F(0)
   if i!=j:M[i],M[j]=M[j],M[i];v=-v
   x=M[j][j];v*=x;M[j]=[y/x for y in M[j]]
   for i in range(j+1,n):
     x=M[i][j];M[i]=[a-x*b for a,b in zip(M[i],M[j])]
 return v
def sign(x):return (x>0)-(x<0)
import json
stocks=json.loads("[\n  {\n    \"class\": 2,\n    \"orientation_code\": 562937067976513,\n    \"P\": [\n      [\n        \"28831050797013/50000000000000\",\n        \"1\"\n      ],\n      [\n        \"54932169921037/100000000000000\",\n        \"71229262903283/100000000000000\"\n      ],\n      [\n        \"4695963725329/6250000000000\",\n        \"8291813345329/50000000000000\"\n      ],\n      [\n        \"0\",\n        \"2341038696339/20000000000000\"\n      ],\n      [\n        \"22741294349101/50000000000000\",\n        \"3460793353847/25000000000000\"\n      ],\n      [\n        \"28831050296981/50000000000000\",\n        \"12304343897403/100000000000000\"\n      ],\n      [\n        \"17502075661967/20000000000000\",\n        \"11705192481689/100000000000000\"\n      ],\n      [\n        \"1\",\n        \"0\"\n      ]\n    ],\n    \"rho_low\": \"1066186011480670291787806997700184143778934243162158198359/33850637229913139522770186463605831533481497085827500000000\",\n    \"rho_high\": \"113166425844151890074594047494461184306306585797366587259418923/503432996571033050219703883016775546452881131857624000000000\",\n    \"claimed_upper\": \"84.480193\"\n  },\n  {\n    \"class\": 3,\n    \"orientation_code\": 3588788773021710,\n    \"P\": [\n      [\n        \"75676339363893/100000000000000\",\n        \"1\"\n      ],\n      [\n        \"75521987627269/100000000000000\",\n        \"2999860026631/3125000000000\"\n      ],\n      [\n        \"1930152312063/4000000000000\",\n        \"7979643556957/12500000000000\"\n      ],\n      [\n        \"37838169181931/50000000000000\",\n        \"22983147647973/50000000000000\"\n      ],\n      [\n        \"0\",\n        \"8736289901401/20000000000000\"\n      ],\n      [\n        \"36380750241401/50000000000000\",\n        \"44710146579531/100000000000000\"\n      ],\n      [\n        \"82124390196601/100000000000000\",\n        \"21840725253507/50000000000000\"\n      ],\n      [\n        \"1\",\n        \"0\"\n      ]\n    ],\n    \"rho_low\": \"212224064028727794048563837405216132583645929057129686911/41079198295473465969883930735478219800219300903790000000000\",\n    \"rho_high\": \"49874487451525755054297490089943640507070491280508266382439101/3588900762545531342657887012945649816786894041996928000000000\",\n    \"claimed_upper\": \"51.864736\"\n  },\n  {\n    \"class\": 4,\n    \"orientation_code\": 30328992650626643,\n    \"P\": [\n      [\n        \"65154203567911/100000000000000\",\n        \"0\"\n      ],\n      [\n        \"1\",\n        \"56352812879089/100000000000000\"\n      ],\n      [\n        \"0\",\n        \"55463890471861/100000000000000\"\n      ],\n      [\n        \"60546834581011/100000000000000\",\n        \"28638556504299/50000000000000\"\n      ],\n      [\n        \"45152370410659/100000000000000\",\n        \"60687764712973/100000000000000\"\n      ],\n      [\n        \"62953449084813/100000000000000\",\n        \"34864846910457/50000000000000\"\n      ],\n      [\n        \"2158298915013/4000000000000\",\n        \"15259695551881/20000000000000\"\n      ],\n      [\n        \"12761101613563/20000000000000\",\n        \"1\"\n      ]\n    ],\n    \"rho_low\": \"4289013552148753137719514462462711205919803888391418552523233/202640438403910198351032627083920607323101429584828240000000000\",\n    \"rho_high\": \"473000046180144654619354836765166133580370030379089502073869809/14106901803115488224115961239236349143544716355393890000000000\",\n    \"claimed_upper\": \"39.80147061\"\n  }\n]\n")
for stock in stocks:
 w=stock['orientation_code'];P=[tuple(map(F,p)) for p in stock['P']]
 aa={t:det([[1,*P[i]] for i in t]) for t in combinations(range(8),3)}
 xx={t:det([[*P[i],P[i][0]**2,1] for i in t]) for t in Q}
 yy={t:det([[*P[i],P[i][1]**2,1] for i in t]) for t in Q}
 zz={t:det([[1,*P[i],P[i][0]**2,P[i][1]**2] for i in t]) for t in combinations(range(8),5)}
 A=lambda t:aa[tuple(sorted(t))]*parity(t)
 X=lambda t:xx[tuple(sorted(t))]*parity(t)
 Y=lambda t:yy[tuple(sorted(t))]*parity(t)
 Z=lambda t:zz[tuple(sorted(t))]*parity(t)
 assert all(sign(a)==ori(w,t) for t,a in aa.items())
 xx0,yy0,_=determinants(w)
 if all(sign(xx[t])==xx0[t] and sign(yy[t])==yy0[t] for t in Q):swap=0
 else:
   swap=1
   assert all(sign(xx[t])==yy0[t] and sign(yy[t])==xx0[t] for t in Q)
 z0=det5(w,lambda t:xx0[tuple(sorted(t))]*parity(t),lambda t:yy0[tuple(sorted(t))]*parity(t))
 assert all(sign(zz[t])==(-1)**swap*z0[t] for t in zz)
 tau={t:-xx[t]/yy[t] for t in Q};lo=F(stock['rho_low']);hi=F(stock['rho_high'])
 assert all(lo<v<hi for v in tau.values() if v>0)
 n1=n2=n3=n4=0;best=F(0)
 for t in zz:
   for s in combinations(t,3):
    a,b=[i for i in t if i not in s]
    p=s+(a,);q=s+(b,);p0=tuple(sorted(p));q0=tuple(sorted(q))
    assert A(s)*Z(s+(a,b))==X(p)*Y(q)-X(q)*Y(p);n1+=1
    assert tau[p0]-tau[q0]==-A(s)*Z(s+(a,b))/(Y(p)*Y(q));n2+=1
   ts={i:tau[tuple(j for j in t if j!=i)] for i in t}
   area=lambda i,j:abs(A(tuple(k for k in t if k not in (i,j))))
   for i,j,k,l in permutations(t,4):
    assert abs((ts[i]-ts[j])*(ts[k]-ts[l]))/(abs((ts[i]-ts[k])*(ts[j]-ts[l])))==area(i,j)*area(k,l)/(area(i,k)*area(j,l));n3+=1
    if 0<ts[i]<ts[j] and ts[k]<ts[l]<0:
     v=area(j,l)*area(i,k)/(area(i,l)*area(j,k))
     assert hi/lo>ts[j]/ts[i]>v;n4+=1;best=max(best,v)
 print('physical class',stock['class'],'axis swap',swap,'identity counts',n1,n2,n3,n4,'best sqrt area',format(sqrt(float(best)),'.10f'))
