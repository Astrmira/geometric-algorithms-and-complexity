"""Rank-one axis-order necessities (adapted from T2260 axis_order_cone.py). Full standard-library checker."""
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

def signed_monotone(code,D,P):
    # For four x-ordered nodes, the second divided differences in omit-descending
    # order are monotone with sign of the third divided difference. For the y
    # projection both second and third signs reverse, so same test applies.
    for w in combinations(P,4):
        vals=[ori(code,t) for t in combinations(w,3)];s=D[tuple(sorted(w))]*parity(w)
        if any(s*(b-a)<0 for a,b in zip(vals,vals[1:])):return False
    # For any five nodes, third divided differences are a3+a4*sum(nodes).
    for w in combinations(P,5):
        vals=[D[tuple(sorted(t))]*parity(t) for t in combinations(w,4)]
        if sum(a!=b for a,b in zip(vals,vals[1:]))>1:return False
    return True
@lru_cache(None)
def axis_orders(code,axis):
    D=determinants(code)[axis]
    return tuple(P for P in permutations(range(N)) if P[0]<P[-1] and signed_monotone(code,D,P))

def pair_ok(code,X,Y):
    y={a:i for i,a in enumerate(Y)}
    for a,b,c in combinations(X,3):
        z=ori(code,(a,b,c))
        if y[b]>max(y[a],y[c]) and z>0:return False
        if y[b]<min(y[a],y[c]) and z<0:return False
    return True
@lru_cache(None)
def order_pairs(code):
    return tuple((x,y) for x in axis_orders(code,0) for y0 in axis_orders(code,1) for y in (y0,y0[::-1]) if pair_ok(code,x,y))


from collections import defaultdict
from itertools import combinations as Cmb
E=list(Cmb(range(8),2));T=list(Cmb(range(8),3));Q=list(Cmb(range(8),4));V=list(Cmb(range(8),5))
def Fm(*tt):
 d=defaultdict(int)
 for t,s in tt:
  for j,c in t:d[j]+=c*s
 return tuple(sorted((j,c)for j,c in d.items() if c))
def unit(i):return ((i,1),)
class Model:
 def __init__(self,code,X,Y):
  dx,dy,col=determinants(code);self.code=code;self.X=X;self.Y=Y;self.row=[];self.b=[];self.ids=[];self.II=[];self.JJ=[];self.VV=[];self.nn=0;self.terms={};self.signs={}
  banks=[('x',E),('y',E),('A',T),('U',Q),('V',Q),('W',V),('R',Q)]
  off=0
  for l,b in banks:
   for t in b:
    self.terms[l,t]=unit(off);off+=1
  self.cap=off;self.low=off+1;self.high=off+2;self.n=off+3
  self.pos={l:{a:i for i,a in enumerate(P)}for l,P in [('x',X),('y',Y)]}
  for l in ('x','y'):
   for i,j in E:self.signs[l,(i,j)]=1 if self.pos[l][i]<self.pos[l][j] else -1
  for t in T:self.signs['A',t]=ori(code,t)
  for t in Q:self.signs['U',t]=dx[t];self.signs['V',t]=dy[t]
  for t in V:
   signs=[]
   for S in Cmb(t,3):
    a,b=(i for i in t if i not in S)
    sx,tx=self.det('U',S+(a,));sy,ty=self.det('V',S+(b,));sx2,tx2=self.det('U',S+(b,));sy2,ty2=self.det('V',S+(a,))
    if sx*sy==-sx2*sy2:signs.append(sx*sy*ori(code,S)*parity(S+(a,b)))
   assert signs and len(set(signs))==1
   self.signs['W',t]=signs[0]
  self.ids=[];self.ident=[]
  # x and y gap addition
  for l,P in [('x',X),('y',Y)]:
   for a,b,c in Cmb(P,3):
    self.add([(1,self.mag(l,(a,c))),(-1,self.mag(l,(a,b))),(-1,self.mag(l,(b,c)))],'gap')
  # triangle determinant in pair gaps; all choices of anchor
  for T0 in T:
   for a in T0:
    b,c=(i for i in T0 if i!=a)
    dA=self.det('A',(a,b,c));x1=self.det('x',(a,b));y1=self.det('y',(a,c));x2=self.det('x',(a,c));y2=self.det('y',(a,b))
    self.add([dA,(-x1[0]*y1[0],Fm((x1[1],1),(y1[1],1))),(x2[0]*y2[0],Fm((x2[1],1),(y2[1],1)))],'area')
  # rank-one dX,dY divided differences, all 6 shared pair comparisons:
  # sorting by axis, D_axis = +/- Vandermonde * 3rd div difference.
  # d2(omit i) - d2(omit j) = (x_j-x_i)*d3 all i<j (check sign)
  for axis,l in [('x','U'),('y','V')]:
   P=self.X if axis=='x' else self.Y
   for q in Cmb(P,4):
    d=self.det(l,q)
    V4=Fm(*[(self.mag(axis,e),1)for e in Cmb(q,2)])
    ds=[]
    for i in q:
     t=tuple(j for j in q if j!=i)
     a=self.det('A',t);V3=Fm(*[(self.mag(axis,e),1)for e in Cmb(t,2)])
     ds.append((a[0],Fm((a[1],1),(V3,-1))))
    for i,j in Cmb(range(4),2):
     # omit first => last trio, higher d2; identity ds_i-ds_j=(x_j-x_i)*d3;
     # for y both A and D negate, so using signed A and D same.
     si,mi=ds[i];sj,mj=ds[j]
     rhs=Fm((d[1],1),(V4,-1),(self.mag(axis,(q[i],q[j])),1))
     self.add([(si,mi),(-sj,mj),(-d[0],rhs)],'div')
  # rank-5 Schur
  for t in V:
   for S in Cmb(t,3):
    a,b=(i for i in t if i not in S)
    A=self.det('A',S);W=self.det('W',S+(a,b));U=self.det('U',S+(a,));V0=self.det('V',S+(b,));U2=self.det('U',S+(b,));V2=self.det('V',S+(a,))
    self.add([(A[0]*W[0],Fm((A[1],1),(W[1],1))),(-U[0]*V0[0],Fm((U[1],1),(V0[1],1))),(U2[0]*V2[0],Fm((U2[1],1),(V2[1],1)))],'schur')
  # all rank-3,4,5 3-term Plucker
  for l,r in [('A',3),('U',4),('V',4),('W',5)]:
   for S in Cmb(range(8),r-2):
    for a,b,c,d in Cmb([i for i in range(8)if i not in S],4):
     terms=[]
     for sg,(u,v),(w,z) in [(1,(a,b),(c,d)),(-1,(a,c),(b,d)),(1,(a,d),(b,c))]:
      p=self.det(l,S+(u,v));q=self.det(l,S+(w,z));terms.append((sg*p[0]*q[0],Fm((p[1],1),(q[1],1))))
     self.add(terms,'plucker'+l)
  # flag incidence for A⊂U,V ⊂W; S size r-1, three other points
  for l,m,r in [('A','U',3),('A','V',3),('U','W',4),('V','W',4)]:
   for S in Cmb(range(8),r-1):
    for a,b,c in Cmb([i for i in range(8)if i not in S],3):
     ts=[]
     for si,u,v,w in [(1,a,b,c),(-1,b,a,c),(1,c,a,b)]:
      p=self.det(l,S+(u,));q=self.det(m,S+(v,w));ts.append((si*p[0]*q[0],Fm((p[1],1),(q[1],1))))
     self.add(ts,'flag'+l+m)
  # crossing explicit rank-one difference: |D_x| |cross(e,f)| = |A(c,d,a)A(c,d,b) dx_e² - A(a,b,c)A(a,b,d) dx_f²|.
  # if e low color, x product e smaller and y product e greater
  for q in Q:
   ef=cross_edges(code,q)
   if ef is None:continue
   e,f=ef
   if col[e]:e,f=f,e
   a,b=e;c,d=f
   M1=Fm((self.mag('A',(c,d,a)),1),(self.mag('A',(c,d,b)),1))
   M2=Fm((self.mag('A',(a,b,c)),1),(self.mag('A',(a,b,d)),1))
   R=self.mag('R',q);self.add([(1,R),(-1,self.mag('A',(a,b,c))),(-1,self.mag('A',(a,b,d)))],'crossarea1');self.add([(1,R),(-1,self.mag('A',(c,d,a))),(-1,self.mag('A',(c,d,b)))],'crossarea2')
   for axis,l,sg in [('x','U',1),('y','V',-1)]:
    A=Fm((M1,1),(self.mag(axis,e),2));B=Fm((M2,1),(self.mag(axis,f),2));C=Fm((R,1),(self.mag(l,q),1));self.add([(1,C),(sg,A),(-sg,B)],'crossrank')
   w0=Fm((self.mag('U',q),1),(self.mag('V',q),-1))
   self.put(Fm((w0,1),(unit(self.high),-1)),0,'cap-hi')
   self.put(Fm((w0,-1),(unit(self.low),1)),0,'cap-lo')
  self.put(((self.high,1),(self.low,-1),(self.cap,-2)),0,'capdiff')
  self.bounds=[(None,None)]*self.n;self.bounds[self.cap]=(0,None)
  for l,P in [('x',X),('y',Y)]:self.bounds[self.mag(l,(P[0],P[-1]))[0][0]]=(0,0)
 def mag(self,l,t):return self.terms[l,tuple(sorted(t))]
 def det(self,l,t):return self.signs[l,tuple(sorted(t))]*parity(t),self.mag(l,t)
 def put(self,a,b,kind):
  k=self.nn;self.nn+=1
  for j,v in a:self.II.append(k);self.JJ.append(j);self.VV.append(v)
  self.b.append(b);self.ids.append((kind,a,b))
 def add(self,ts,kind):
  self.ident.append((kind,ts))
  # identity signed exp forms: singleton sign minority equals sum others
  n=sum(s>0 for s,_ in ts)
  if n in (0,3):raise ValueError(('sign contradiction',kind,ts))
  big=next(t for s,t in ts if s==(1 if n==1 else -1));other=[t for s,t in ts if s!= (1 if n==1 else -1)]
  p,q=other
  self.put(Fm((p,1),(big,-1)),0,kind);self.put(Fm((q,1),(big,-1)),0,kind)
  for a,b in [(1,2),(1,4),(3,4)]:
   self.put(Fm((p,a),(q,b-a),(big,-b)),(-1386294 if b==2 else -2249340),kind)

W0=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
from fractions import Fraction as F
from collections import Counter
import hashlib,json,math
def log_bounds(x,N=150):
 x=F(x);assert x>=1;r=(x-1)/(x+1);a=F(0);p=r
 for k in range(N):a+=2*p/(2*k+1);p*=r*r
 return a,a+2*p/((2*N+1)*(1-r*r))
assert 2*log_bounds(2)[0]>F(1386294,10**6)
assert log_bounds(F(256,27))[0]>F(2249340,10**6)
def rows_for(code,X,Y):
 m=Model(code,tuple(X),tuple(Y));R=tuple(sorted(set((a,int(b))for _,a,b in m.ids)))
 return m,R
def determinant(M):
 n=len(M);return sum(parity(p)*math.prod(M[i][p[i]]for i in range(n))for p in permutations(range(n)))
def physical_control(rec):
 P=[tuple(map(F,r))for r in rec['P']];X=tuple(sorted(range(8),key=lambda i:P[i][0]));Y=tuple(sorted(range(8),key=lambda i:P[i][1]));code=rec['orientation_code'];m,R=rows_for(code,X,Y);vals={}
 for (l,t),j in m.terms.items():
  if l in ('x','y'):
   ax=int(l=='y');x=P[t[1]][ax]-P[t[0]][ax]
  elif l=='A':x=determinant([[1,*P[i]]for i in t])
  elif l in ('U','V'):
   ax=int(l=='V');x=determinant([[*P[i],P[i][ax]**2,1]for i in t])
  elif l=='W':x=determinant([[1,*P[i],P[i][0]**2,P[i][1]**2]for i in t])
  else:
   ee=cross_edges(code,t)
   if ee is None:x=1
   else:
    e,f=ee;a,b=(P[i]for i in e);c,d=(P[i]for i in f);x=abs((b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]))
  if l!='R':assert x*m.signs[l,t]>0,(l,t,x,m.signs[l,t])
  assert x;vals[j[0][0]]=abs(x)
 checks=Counter()
 for k,ts in m.ident:
  v=sum(s*math.prod(vals[j]**c for j,c in t)for s,t in ts)
  assert not v,(k,ts,v)
  checks[k]+=1
 # actual wall ratios must all be in the archived strict metric interval
 lo,hi=F(rec['rho_low']),F(rec['rho_high'])
 for q in Q:
  if cross_edges(code,q) is not None:
   a=vals[m.mag('U',q)[0][0]];b=vals[m.mag('V',q)[0][0]];assert lo<a/b<hi
 print('CONTROL',m.code,len(m.ident),dict(checks),'unique entropy rows',len(R),flush=True)
 return len(m.ident)
def check_certificate(R,cap,packet):
 # packet: [common denominator, [[row index,numerator],...]]
 den=int(packet[0]);assert den>0;ee=defaultdict(int);used=set();v=0
 for i,a in packet[1]:
  assert type(i)==int and 0<=i<len(R) and i not in used
  used.add(i);a=int(a);assert a>0
  c,b=R[i];v-=a*b
  for j,z in c:ee[j]+=a*z
 assert {j:z for j,z in ee.items()if z}=={cap:-den}
 return F(v,den*10**6),frozenset(R[i]for i in used)
if __name__=='__main__':
 import sys,pathlib
 if not __debug__:raise RuntimeError('assertions required')
 stocks=json.loads(pathlib.Path(sys.argv[1]).read_text())
 N=sum(physical_control(r)for r in stocks);print('TOTAL LITERAL POSITIVE IDENTITIES',N)
 if len(sys.argv)==2:raise SystemExit
 # Final certificate replay: caller supplies per-orbit list. Each packet generated for one order pair covers every pair whose bank contains that support.
 packets=json.loads(pathlib.Path(sys.argv[2]).read_text());G=F(packets['G']);assert G>1
 lower=log_bounds(G,2000)[1];records=packets['classes'];assert sorted(int(x)for x in records)==list(range(7))
 total=0;certn=0;minval=None;cnts=[]
 for cl,code in enumerate(W0):
  pairs=order_pairs(code);bank=[]
  for o in records[str(cl)]:
   X,Y=tuple(o['X']),tuple(o['Y']);assert (X,Y)in pairs
   m,R=rows_for(code,X,Y);val,support=check_certificate(R,m.cap,o['cert'])
   assert val>lower
   bank.append((val,support));certn+=1
   if minval is None or val<minval:minval=val
  assert bank
  for X,Y in pairs:
   m,R=rows_for(code,X,Y);S=set(R)
   assert any(t[1]<=S for t in bank),(cl,X,Y)
   total+=1
  cnts.append(len(pairs));print('ORBIT',cl,'order pairs',len(pairs),'certs',len(bank),'all exact covered',flush=True)
 assert cnts==[119,119,119,119,221,180,180] and total==1057
 print('FULL COMPLETE K8 CONTRAST',G,'EXCLUDED; axis-order cases',total,'exact duals',certn,'min rational log lower',str(minval))
