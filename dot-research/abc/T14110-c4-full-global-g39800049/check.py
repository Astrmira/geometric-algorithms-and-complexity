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

from functools import lru_cache
def pos_relations(m,extra=True):
 out=set()
 for kind,ts in m.ident:
  n=sum(s>0 for s,_ in ts);assert n in (1,2)
  sg=1 if n==1 else -1
  a=next(t for s,t in ts if s==sg);p=tuple(sorted(t for s,t in ts if s!=sg))
  out.add((a,p))
 if extra:
  # Nonconvex rank-one Jensen and pair variance; all real area/gap terms positive.
  for Q0 in Q:
   if cross_edges(m.code,Q0) is not None:continue
   inside=[]
   for d in Q0:
    a,b,c=(i for i in Q0 if i!=d);z=ori(m.code,(a,b,c))
    if all(ori(m.code,t)==z for t in ((a,b,d),(b,c,d),(c,a,d))):inside.append((a,b,c,d))
   assert len(inside)==1
   a,b,c,d=inside[0];outer=(a,b,c);A=m.mag('A',outer);h={i:m.mag('A',tuple(j for j in Q0 if j!=i))for i in outer}
   out.add((A,tuple(sorted(h.values()))))
   for axis,l in [('x','U'),('y','V')]:
    D=m.mag(l,Q0)
    out.add((D,tuple(sorted(Fm((h[i],1),(m.mag(axis,(i,d)),2))for i in outer))))
    out.add((Fm((D,1),(A,1)),tuple(sorted(Fm((h[i],1),(h[j],1),(m.mag(axis,(i,j)),2))for i,j in Cmb(outer,2)))))
 return tuple(sorted(out))
@lru_cache(None)
def log_int(n):
 assert type(n)==int and n>0
 if n==1:return F(0),F(0)
 p=n.bit_length()-1;v=F(n,2**p);l,h=log_bounds(v,30);a,b=log_bounds(2,30)
 return l+p*a,h+p*b
@lru_cache(None)
def entropy_const(ps):
 assert all(type(p)==int and p>=0 for p in ps) and sum(ps)>0
 q=sum(ps);z=q*log_int(q)[0]-sum(p*log_int(p)[1]for p in ps if p)
 return z.numerator*10**6//z.denominator
def tangent_row(rel,ps):
 a,ts=rel;assert len(ts)==len(ps);q=sum(ps);assert q>0
 return Fm((a,-q),*[(t,p)for t,p in zip(ts,ps)if p]),-entropy_const(tuple(ps))
def exact_dual(rows,z,cap,n):
 I=[k for k,x in enumerate(z)if x>1e-10]
 if not I:return None
 Z=[float(z[i]) for i in I]
 eqs=[{} for j in range(n)];rhs=[F(0)]*n;rhs[cap]=F(-1)
 for k,i in enumerate(I):
  a,b=rows[i]
  for j,v in a:eqs[j][k]=F(v)
 # columns variables: z. Eliminate one pivot per iteration, select sparsest pivot eq.
 E=[(a,b)for a,b in zip(eqs,rhs)if a or b]
 piv=[];used=set()
 while E:
  h=min(range(len(E)),key=lambda i:len(E[i][0]))
  a,b=E.pop(h)
  if not a:
   if b:return None
   continue
  # choose large magnitude or least occurrences to control fill
  freqs=Counter(k for d,_ in E for k in d)
  k=min(a,key=lambda k:(freqs[k],-abs(a[k])))
  v=a.pop(k);a={j:x/v for j,x in a.items()};b/=v;piv.append((k,a,b));used.add(k)
  J=[]
  for d,c in E:
   if k in d:
    mul=d.pop(k)
    for j,x in a.items():
     t=d.get(j,F(0))-mul*x
     if t:d[j]=t
     elif j in d:del d[j]
    c-=mul*b
   if d or c:J.append((d,c))
  E=J
 x={k:F(z[I[k]]).limit_denominator(10**12)for k in range(len(I))if k not in used}
 for k,a,b in reversed(piv):x[k]=b-sum(v*x[j]for j,v in a.items())
 if min(x.values())<0:return None
 # exact target and objective
 bank={rows[I[k]]:v for k,v in x.items()if v}
 C=defaultdict(F);val=F(0)
 for (a,b),v in bank.items():
  val-=v*F(b,10**6)
  for j,q in a:C[j]+=q*v
 if {j:q for j,q in C.items()if q}!={cap:F(-1)}:return None
 return val,bank

def recover_support(R,cap,ids,source=None,supplied=()):
 """Literal rational solve A^T w=-e_cap. Sparse elimination, deterministic pivot.
 If columns are dependent, exactly the free coordinate values must be supplied."""
 assert ids==sorted(set(ids)) and ids and all(type(i)==int and 0<=i<len(R) for i in ids)
 n=max(cap+1,max(j for i in ids for j,_ in R[i][0])+1)
 eqs=[{} for _ in range(n)];rhs=[F(0)]*n;rhs[cap]=F(-1)
 for k,i in enumerate(ids):
  a,b=R[i]
  for j,v in a:eqs[j][k]=F(v)
 E=[(a,b)for a,b in zip(eqs,rhs)if a or b];piv=[];used=set()
 while E:
  h=min(range(len(E)),key=lambda i:(len(E[i][0]),i));a,b=E.pop(h)
  if not a:
   assert b==0;continue
  freqs=Counter(k for d,_ in E for k in d)
  k=min(a,key=lambda k:(freqs[k],-abs(a[k]),k))
  v=a.pop(k);a={j:x/v for j,x in a.items()};b/=v;piv.append((k,a,b));used.add(k)
  J=[]
  for d,c in E:
   if k in d:
    mul=d.pop(k)
    for j,x in a.items():
     t=d.get(j,F(0))-mul*x
     if t:d[j]=t
     elif j in d:del d[j]
    c-=mul*b
   if d or c:J.append((d,c))
  E=J
 free=sorted(set(range(len(ids)))-used)
 if source is not None:
  assert not supplied;x={k:source[k]for k in free}
 else:
  assert [k for k,v in supplied]==free;x={k:F(v)for k,v in supplied}
 for k,a,b in reversed(piv):x[k]=b-sum(v*x[j]for j,v in a.items())
 assert set(x)==set(range(len(ids))) and min(x.values())>0
 if source is not None:assert x==source
 Z=defaultdict(F);value=F(0)
 for k,i in enumerate(ids):
  c,b=R[i];z=x[k];value-=z*F(b,10**6)
  for j,q in c:Z[j]+=z*q
 assert {j:z for j,z in Z.items()if z}=={cap:F(-1)}
 return value,frozenset(R[i]for i in ids),[(k,str(x[k]))for k in free]


def complete_flag_relations(m):
 # Existing adaptive positive-sum relations (unmodified history).
 base=set(pos_relations(m));ext=set();count=Counter();bad=[]
 # Column subspaces: L=1, X=(1,x), Y=(1,y), A=(1,x,y),
 # Px=(1,x,x²), Py=(1,y,y²), U and V as previously, W rank5.
 r={'L':1,'x':2,'y':2,'A':3,'Px':3,'Py':3,'U':4,'V':4,'W':5}
 flags={
 'L':('x','y','A','Px','Py','U','V','W'),
 'x':('A','Px','U','V','W'),
 'y':('A','Py','U','V','W'),
 'A':('U','V','W'),
 'Px':('U','W'),
 'Py':('V','W'),
 'U':('W',),'V':('W',)}
 def D(l,t):
  if l=='L':assert len(t)==1;return 1,()
  if l not in ('Px','Py'):return m.det(l,t)
  axis='x' if l=='Px'else 'y';tt=[m.det(axis,e)for e in Cmb(t,2)]
  return math.prod(s for s,_ in tt),Fm(*[(p,1)for s,p in tt])
 def add(ts,kind):
  n=sum(s>0 for s,_ in ts);k=len(ts);count[kind,'all']+=1
  if n in (0,k):bad.append((kind,ts));return
  if n not in (1,k-1):return
  sg=1 if n==1 else -1;a=next(t for s,t in ts if s==sg);p=tuple(sorted(t for s,t in ts if s!=sg))
  z=(a,p)
  if z not in base:ext.add(z);count[kind,'pos']+=1
 for l in ('x','y','Px','Py'):
  for S in Cmb(range(8),r[l]-2):
   for a,b,c,d in Cmb([i for i in range(8)if i not in S],4):
    ts=[]
    for sg,(u,v),(w,z) in [(1,(a,b),(c,d)),(-1,(a,c),(b,d)),(1,(a,d),(b,c))]:
     p=D(l,S+(u,v));q=D(l,S+(w,z));ts.append((sg*p[0]*q[0],Fm((p[1],1),(q[1],1))))
    add(ts,'plucker-'+l)
 for l,ls in flags.items():
  for h in ls:
   for S in Cmb(range(8),r[l]-1):
    for B in Cmb([i for i in range(8)if i not in S],r[h]-r[l]+2):
     T=[]
     for i,b in enumerate(B):
      p=D(l,S+(b,));q=D(h,S+tuple(c for c in B if c!=b))
      T.append(((-1)**i*p[0]*q[0],Fm((p[1],1),(q[1],1))))
     add(T,'flag-'+l+'-'+h)
 return tuple(sorted(set(base)|ext)),count,bad

def geom_upper(m):
 R=[];tags=[]
 def put(a,b,tag):R.append((a,b));tags.append(tag)
 def span(l,t):
  p=m.pos[l];a=min(t,key=p.get);b=max(t,key=p.get);return m.mag(l,(a,b))
 # |triangle doubled area| <= axis bounding rectangle area.
 for t in T:
  put(Fm((m.mag('A',t),1),(span('x',t),-1),(span('y',t),-1)),0,('abox',t))
 for q in Q:
  # Vandermonde coefficient sum: (p+q)(q+r)(p+r) <= (p+q)(q+r)(p+q+r).
  for axis,l in [('x','U'),('y','V')]:
   a,b,c,d=sorted(q,key=m.pos[axis].get);other='y' if axis=='x'else 'x'
   put(Fm((m.mag(l,q),1),(span(other,q),-1),(m.mag(axis,(a,c)),-1),(m.mag(axis,(b,d)),-1),(m.mag(axis,(a,d)),-1)),0,('vand',axis,q))
  if cross_edges(m.code,q)is not None:
   h=log_int(2)[1];up=-((-h.numerator*10**6)//h.denominator)
   put(Fm((m.mag('R',q),1),(span('x',q),-1),(span('y',q),-1)),up,('crossbox',q))
  else:
   # Bhatia-Davis variance exact upper via strict interior barycentric mean.
   inside=[]
   for d in q:
    a,b,c=(i for i in q if i!=d);z=ori(m.code,(a,b,c))
    if all(ori(m.code,t)==z for t in ((a,b,d),(b,c,d),(c,a,d))):inside.append((a,b,c,d))
   assert len(inside)==1
   a,b,c,d=inside[0];outer=(a,b,c);H=m.mag('A',outer)
   for axis,l in [('x','U'),('y','V')]:
    i=min(outer,key=m.pos[axis].get);j=max(outer,key=m.pos[axis].get)
    put(Fm((m.mag(l,q),1),(H,-1),(m.mag(axis,(i,d)),-1),(m.mag(axis,(d,j)),-1)),0,('BD',axis,q))
    h=log_int(4)[0];b0=h.numerator*10**6//h.denominator
    put(Fm((m.mag(l,q),1),(H,-1),(span(axis,outer),-2)),-b0,('Popo',axis,q))
 for t in V:
  h=log_int(16)[1];up=-((-h.numerator*10**6)//h.denominator)
  put(Fm((m.mag('W',t),1),(span('x',t),-3),(span('y',t),-3)),up,('Wbox',t))
 return tuple(sorted(set(R))),tags
from itertools import combinations_with_replacement,permutations
def rank_aware_upper(m):
 R=set();info=[]
 edges=tuple(Cmb(range(4),2));choices=list(combinations_with_replacement(edges,3))
 def dominates(g,h):
  return any(all(a<=c and d<=b for (a,b),(c,d)in zip(g,p))for p in permutations(h))
 for q0 in Q:
  for axis,l in [('x','U'),('y','V')]:
   q=tuple(sorted(q0,key=m.pos[axis].get));other='y'if axis=='x'else 'x';sig=m.det(l,q)[0]*(1 if axis=='x'else -1)
   # U in x-order coefficients (-V0,+V1,-V2,+V3); V opposite.
   def cb(J):
    J=set(J)
    if len(J)in (1,3):
     j=next(iter(J))if len(J)==1 else next(i for i in range(4)if i not in J)
     s=(-1)**(j+1)*(1 if len(J)==1 else -1)
     return s,tuple(Cmb([i for i in range(4)if i!=j],2)),1,None
    a=tuple(sorted(J))
    if a in ((1,3),(0,2)):
     return (1 if a==(1,3)else -1),((0,2),(1,3),(0,3)),1,None
    if a in ((0,1),(2,3)):
     return (1 if a==(0,1)else -1),((0,1),(2,3),(0,3)),2,None
    # c1+c2 = q span (r-p); c0+c3 is its negative.
    z=1 if a==(1,2)else -1
    return 0,((1,2),(0,3),(0,3)),1,z
   O=tuple(sorted(q,key=m.pos[other].get));terms=[]
   for k in range(3):
    J0=[q.index(i)for i in O[k+1:]];s,p,c,unk=cb(J0);s*=sig
    if s>=0:terms.append((k,s,p,c,None if unk is None else unk*sig))
   assert terms
   if len(terms)==1 and terms[0][1]==0:
    k,s,p,c,unke=terms[0];# actual positive determinant forces this coefficient positive
    terms=[(k,1,((1,2),(0,3),(2,3)if unke==1 else (0,1)),1,None)]
   lo=min(t[0]for t in terms);hi=max(t[0]for t in terms);othergap=m.mag(other,(O[lo],O[hi+1]));fac=max(t[3]for t in terms)
   # all minimal interval triple dominators; many but affine rows dedup.
   valid=[g for g in choices if all(dominates(g,t[2])for t in terms)]
   # drop dominated products: if g dominates h then h tighter.
   minimal=[]
   for g in valid:
    if not any(h!=g and dominates(g,h) and not dominates(h,g)for h in valid):minimal.append(g)
   for g in minimal:
    A=Fm((m.mag(l,q0),1),(othergap,-1),*[(m.mag(axis,(q[a],q[b])),-1)for a,b in g])
    u=log_int(fac)[1];B=-((-u.numerator*10**6)//u.denominator)
    R.add((A,B));info.append((axis,q0,g,lo,hi,fac,len(terms)))
 return tuple(sorted(R)),info
def nested_rg_rows(m,px,py):
 R=set();adj={}
 for l,P,prefix in [('x',m.X,px),('y',m.Y,py)]:
  adj[l]=[m.mag(l,(a,b))for a,b in zip(P,P[1:])]
  for i,k in enumerate(prefix):
   for j in range(7):
    if j not in prefix[:i+1]:R.add((Fm((adj[l][j],1),(adj[l][k],-1)),0))
  for i,j in Cmb(range(8),2):
   mx=next((k for k in prefix if i<=k<j),None)
   if mx is None:continue
   big=m.mag(l,(P[i],P[j]))
   for a,b in Cmb(range(i,j+1),2):
    if a==i and b==j or not a<=mx<b:continue
    small=m.mag(l,(P[a],P[b]));n=1+(j-i)-(b-a);h=log_int(n)[1];up=-((-h.numerator*10**6)//h.denominator)
    R.add((Fm((big,1),(small,-1)),up))
 return R,adj


@lru_cache(None)
def prefix_ratio_rows(prefix):
 rem=tuple(i for i in range(7)if i not in prefix);H=[];mask=0
 for k in prefix:
  mask|=1<<k;H.append(mask)
 for u in range(1,1<<len(rem)):
  h=mask
  for j,k in enumerate(rem):
   if u>>j&1:h|=1<<k
  H.append(h)
 # no empty H needed; all nonzero threshold sets allowed.
 I=[(i,j,((1<<j)-1)^((1<<i)-1))for i,j in Cmb(range(8),2)]
 counts={x:[(x&h).bit_count()for h in H]for i,j,x in I};out=[]
 for i,j,a in I:
  ca=counts[a]
  for k,l,b in I:
   if (i,j)==(k,l):continue
   cb=counts[b]
   if any(x==0 and y>0 for x,y in zip(ca,cb)):continue
   v=max(F(y,x)for x,y in zip(ca,cb)if x)
   assert v>0
   out.append((i,j,k,l,v))
 return tuple(out)
def sharp_rg_rows(m,px,py):
 R=set();adj={}
 for l,P,prefix in [('x',m.X,tuple(px)),('y',m.Y,tuple(py))]:
  adj[l]=[m.mag(l,(a,b))for a,b in zip(P,P[1:])]
  for i,j,k,n,v in prefix_ratio_rows(prefix):
   a,b=log_int(v.numerator);c,d=log_int(v.denominator);h=b-c;up=-((-h.numerator*10**6)//h.denominator)
   R.add((Fm((m.mag(l,(P[k],P[n])),1),(m.mag(l,(P[i],P[j])),-1)),up))
 return R,adj

def rg_rows(m,px,py):
 A,adj=nested_rg_rows(m,px,py);B,_=sharp_rg_rows(m,px,py);return A|B,adj


def replay_setup(pk):
 m,R=rows_for(W0[0],*order_pairs(W0[0])[63]);rel,cc,bad=complete_flag_relations(m);assert not bad;S=set(R);S.update(tangent_row(rel[i],tuple(p))for i,p in pk['extra']);S.update(geom_upper(m)[0]);S.update(rank_aware_upper(m)[0])
 for l,P in [('x',m.X),('y',m.Y)]:
  for a,b in Cmb(P,2):
   n=P.index(b)-P.index(a);h=log_int(n)[1];S.add((m.mag(l,(a,b)),-((-h.numerator*10**6)//h.denominator)))
 S.add((((m.cap,-1),),0))
 return m,rel,S
def replay_leaf(m,rel,S,mode,rec,G):
 if mode==2:px,py,extra,ids,free,v=rec
 else:px,py,ids,free,v=rec;extra=[]
 px=tuple(px);py=tuple(py);assert px and py and len(set(px))==len(px) and len(set(py))==len(py) and all(0<=k<7 for k in px+py)
 br,adj=(nested_rg_rows(m,px,py)if mode==0 else rg_rows(m,px,py))
 for l,p in [('x',px),('y',py)]:
  g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
 ext=set()
 for i,p in extra:
  assert type(i)==int and 0<=i<len(rel);ext.add(tangent_row(rel[i],tuple(p)))
 assert len(ext)==len(extra)
 R=tuple(sorted(S|br|ext));val,used,actual_free=recover_support(R,m.cap,ids,supplied=free);assert val==F(v)
 assert val>log_int(F(G).numerator)[1]-log_int(F(G).denominator)[0]
 assert ext.issubset(used)
 return val,len(ids),len(extra)
def check_tree(pk,leaves,branches,G):
 m,rel,S=replay_setup(pk);L={};B={}
 for mode,rec in leaves:
  k=tuple(rec[0]),tuple(rec[1]);assert k not in L;L[k]=mode,rec
 for px,py,ax,*_ in branches:
  k=tuple(px),tuple(py);assert k not in B and k not in L;assert ax in (0,1);B[k]=ax
 todo=[((i,),(j,))for i in range(7)for j in range(7)];vis=set();values=[];counts=Counter()
 while todo:
  k=todo.pop();assert k not in vis;vis.add(k)
  if k in B:
   ax=B[k];p=k[ax];assert len(p)<7;counts['branches']+=1
   for i in range(7):
    if i not in p:todo.append((k[0]+(i,),k[1])if ax==0 else(k[0],k[1]+(i,)))
  else:
   assert k in L,k;mode,rec=L[k];v,n,e=replay_leaf(m,rel,S,mode,rec,G);values.append(v);counts['leaves']+=1;counts['weights']+=n;counts['adaptive_rows']+=e;counts['mode'+str(mode)]+=1
 assert vis==set(L)|set(B);assert counts['leaves']==len(L);print('TREE MATCH',dict(counts),'G',G,'min-log',str(min(values)),'display',math.exp(float(min(values))),flush=True)
 return counts,min(values)


def product_interval_coeff(prefix,indices):
 H=[];h=0;rem=[i for i in range(7)if i not in prefix]
 for i in prefix:h|=1<<i;H.append(h)
 for k in range(1,1<<len(rem)):
  a=h
  for j,i in enumerate(rem):
   if k>>j&1:a|=1<<i
  H.append(a)
 I=list(Cmb(range(8),2));assert 2<=len(indices)<=3 and all(0<=i<len(I)for i in indices)
 D=[]
 for k in indices:
  u,v=I[k];a=((1<<v)-1)^((1<<u)-1);D.append([(a&x).bit_count()for x in H])
 return [sum(math.prod(D[i][j]for i,j in enumerate(p))for p in set(permutations(t)))for t in combinations_with_replacement(range(len(H)),len(indices))]
def product_row(m,px,py,rec):
 ax,num,den,nn,dd=rec;assert ax in (0,1) and nn>0 and dd>0
 prefix=px if ax==0 else py
 a,b=product_interval_coeff(prefix,num),product_interval_coeff(prefix,den)
 assert all(x==0 or y>0 for x,y in zip(a,b));v=max(F(x,y)for x,y in zip(a,b)if y);assert F(nn,dd)>=v and v>0
 h=log_int(nn)[1]-log_int(dd)[0];B=-((-h.numerator*10**6)//h.denominator)
 I=list(Cmb(range(8),2));l='x'if ax==0 else'y';P=m.X if ax==0 else m.Y
 def mag(i):
  u,v=I[i];return m.mag(l,(P[u],P[v]))
 return Fm(*[(mag(i),1)for i in num],*[(mag(i),-1)for i in den]),B
def replay_product_leaf(m,rel,S,rec,G):
 px,py,ex,ids,free,val=rec;assert px and py
 br,adj=rg_rows(m,px,py)
 for l,p in [('x',px),('y',py)]:
  g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
 E={product_row(m,tuple(px),tuple(py),r)for r in ex};assert len(E)==len(ex)
 R=tuple(sorted(S|br|E));v,s,_=recover_support(R,m.cap,ids,supplied=free);assert v==F(val) and v>log_int(F(G).numerator)[1]-log_int(F(G).denominator)[0] and E<=s
 return v,len(ids),len(E)

def replay_combined_leaf(m,rel,S,mode,rec,G):
 if mode!=3:return replay_leaf(m,rel,S,mode,rec,G)
 px,py,fx,pxtr,ids,free,val=rec
 assert px and py and len(set(px))==len(px) and len(set(py))==len(py) and all(0<=k<7 for k in px+py)
 br,adj=rg_rows(m,px,py)
 for l,p in [('x',px),('y',py)]:
  g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
 E0={tangent_row(rel[i],tuple(p))for i,p in fx};E1={product_row(m,tuple(px),tuple(py),r)for r in pxtr}
 assert len(E0)==len(fx) and len(E1)==len(pxtr) and not E0.intersection(E1)
 R=tuple(sorted(S|br|E0|E1));v,s,free2=recover_support(R,m.cap,ids,supplied=free)
 assert v==F(val) and v>(log_int(F(G).numerator)[1]-log_int(F(G).denominator)[0]) and E0|E1<=s
 return v,len(ids),len(E0)+len(E1)
def replay_new_part(PK,LP,idx):
 m,rel,S=replay_setup(PK);vals=[];ct=Counter()
 for mode,rec in LP:
  v,n,e=replay_combined_leaf(m,rel,S,mode,rec,37);vals.append(v);ct['leaves']+=1;ct['weights']+=n;ct['mode'+str(mode)]+=1
  ct['flags']+=len(rec[2]);ct['products']+=len(rec[3])if mode==3 else 0
 print('G37 PART MATCH',idx,dict(ct),str(min(vals)),math.exp(float(min(vals))),flush=True)

def setup_other_rank(PK,cl,origin):
 m,R=rows_for(W0[cl],*order_pairs(W0[cl])[origin]);rel,cc,bad=complete_flag_relations(m);assert not bad
 S=set(R);S.update(tangent_row(rel[i],tuple(p))for i,p in PK['extra']);S.update(geom_upper(m)[0]);S.update(rank_aware_upper(m)[0])
 for l,P in [('x',m.X),('y',m.Y)]:
  for a,b in Cmb(P,2):
   n=P.index(b)-P.index(a);h=log_int(n)[1];S.add((m.mag(l,(a,b)),-((-h.numerator*10**6)//h.denominator)))
 S.add((((m.cap,-1),),0));return m,rel,S
def replay_rank39_part(PK,rec,idx):
 m,rel,S=setup_other_rank(PK,4,123);ct=Counter();vals=[]
 for x in rec:
  v,n,e=replay_combined_leaf(m,rel,S,3,x,39);vals.append(v);ct['leaves']+=1;ct['weights']+=n;ct['flags']+=len(x[2]);ct['products']+=len(x[3])
 print('C4/123 G39 PART MATCH',idx,dict(ct),str(min(vals)),math.exp(float(min(vals))),flush=True)

def primitive_vec(a):
 d=math.gcd(*a);d=abs(d);assert d>0;return tuple(x//d for x in a)
def rank_int(M,n=7):
 B={}
 for u in M:
  a=list(u)
  for k in sorted(B):
   if a[k]:
    y=B[k];a=[y[k]*v-a[k]*w for v,w in zip(a,y)]
    d=abs(math.gcd(*a))
    if d>1:a=[v//d for v in a]
  k=next((i for i,v in enumerate(a)if v),None)
  if k is not None:B[k]=primitive_vec(a)
  if len(B)>=n-1:return len(B)
 return len(B)
def interval_form(c):
 a,b,u,v,p,q=c;assert 0<=a<b<=7 and 0<=u<v<=7 and (a,b)!=(u,v) and p>0 and q>0
 return tuple(q*int(a<=i<b)-p*int(u<=i<v)for i in range(7))
@lru_cache(None)
def cut_generators(prefix,cuts):
 h=0;H=[];rem=[i for i in range(7)if i not in prefix]
 for i in prefix:h|=1<<i;H.append(h)
 for k in range(1,1<<len(rem)):
  a=h
  for j,i in enumerate(rem):
   if k>>j&1:a|=1<<i
  H.append(a)
 R={tuple(int(h>>i&1)for i in range(7))for h in H} if prefix else {tuple(int(i==j)for i in range(7))for j in range(7)}
 forms=[tuple(int(k==j)-int(k==i)for k in range(7))for r,i in enumerate(prefix)for j in range(7)if j not in prefix[:r+1]]
 for c in cuts:
  f=interval_form(c);forms.append(f)
  Z=[(sum(a*b for a,b in zip(f,r)),r)for r in R];good={r for t,r in Z if t<=0};pos=[(t,r)for t,r in Z if t>0];neg=[(t,r)for t,r in Z if t<0]
  for a,u in pos:
   for b,v in neg:good.add(primitive_vec(tuple(-b*x+a*y for x,y in zip(u,v))))
  def extreme(r):
   A=[f for f in forms if sum(a*b for a,b in zip(f,r))==0]
   A.extend(tuple(int(i==k)for i in range(7))for k,x in enumerate(r)if not x)
   return rank_int(A)==6
  R={r for r in good if extreme(r)}
 return tuple(sorted(R))
def weighted_ratio_rows(m,ax,prefix,cuts):
 l='x'if ax==0 else'y';P=m.X if ax==0 else m.Y;R=set();rr=cut_generators(tuple(prefix),tuple(cuts))
 for a,b,u,v,p,q in cuts:
  h=log_int(p)[1]-log_int(q)[0];B=-((-h.numerator*10**6)//h.denominator);R.add((Fm((m.mag(l,(P[a],P[b])),1),(m.mag(l,(P[u],P[v])),-1)),B))
 if not rr:return R,0
 I=list(Cmb(range(8),2));counts=[tuple(sum(r[i:j])for r in rr)for i,j in I]
 for a,(i,j) in enumerate(I):
  for b,(k,v) in enumerate(I):
   if a==b or any(x==0 and y>0 for x,y in zip(counts[a],counts[b])):continue
   z=[F(y,x)for x,y in zip(counts[a],counts[b])if x]
   if not z or max(z)<=0:continue
   c=max(z);h=log_int(c.numerator)[1]-log_int(c.denominator)[0];B=-((-h.numerator*10**6)//h.denominator);R.add((Fm((m.mag(l,(P[k],P[v])),1),(m.mag(l,(P[i],P[j])),-1)),B))
 return R,len(rr)
def weighted_path(P):
 assert len(P)==2
 Q=tuple(tuple(tuple(c)for c in p)for p in P)
 assert all(len(c)==6 and all(type(x)==int for x in c) and 0<=c[0]<c[1]<=7 and 0<=c[2]<c[3]<=7 and c[:2]!=c[2:4] and c[4]>0 and c[5]>0 for p in Q for c in p)
 return Q
def secant_ratio_rows(m,ax,prefix,cuts):
 l='x'if ax==0 else'y';P=m.X if ax==0 else m.Y;R=set();rr=cut_generators(tuple(prefix),tuple(cuts))
 for a,b,u,v,p,q in cuts:
  h=log_int(p)[1]-log_int(q)[0];B=-((-h.numerator*10**6)//h.denominator);R.add((Fm((m.mag(l,(P[a],P[b])),1),(m.mag(l,(P[u],P[v])),-1)),B))
 if not rr:return R,0
 I=list(Cmb(range(8),2));counts=[tuple(sum(r[i:j])for r in rr)for i,j in I]
 for a,(i,j) in enumerate(I):
  for b,(k,v) in enumerate(I):
   if a==b or any(x==0 and y>0 for x,y in zip(counts[a],counts[b])):continue
   z=[F(y,x)for x,y in zip(counts[a],counts[b])if x]
   if not z or max(z)<=0:continue
   c=max(z);h=log_int(c.numerator)[1]-log_int(c.denominator)[0];B=-((-h.numerator*10**6)//h.denominator);R.add((Fm((m.mag(l,(P[k],P[v])),1),(m.mag(l,(P[i],P[j])),-1)),B))

 # Reverse log-sum-exp chord bounds on every finite positive interval-ratio range.
 def lf(x):
  a,b=log_int(x.numerator);c,d=log_int(x.denominator);return a-d,b-c
 for a,k,b in Cmb(range(8),3):
  L=counts[I.index((a,k))];D=counts[I.index((k,b))]
  if any(x and not y for x,y in zip(L,D)):continue
  vals=[F(x,y)for x,y in zip(L,D)if y]
  if not vals:continue
  lo,hi=min(vals),max(vals)
  if lo<=0:continue
  xl,xu=lf(lo),lf(hi);fl,fu=lf(1+lo),lf(1+hi);q=4096
  if lo==hi:sl=lo/(1+lo)
  else:
   den=sum(xu)-sum(xl);sl=(sum(fu)-sum(fl))/den if den>0 else lo/(1+lo)
  p=max(0,min(q,int(sl*q+F(1,2))))
  h=max(q*fl[1]-p*xl[0],q*fu[1]-p*xu[0]);B0=-((-h.numerator*10**6)//h.denominator)
  R.add((Fm((m.mag(l,(P[a],P[b])),q),(m.mag(l,(P[a],P[k])),-p),(m.mag(l,(P[k],P[b])),-(q-p))),B0))
 return R,len(rr)


def mixed_geometric_row(m,ax,H,i,PJ,q):
 l='x'if ax==0 else'y';P=m.X if ax==0 else m.Y
 I=list(Cmb(range(8),2));assert type(i)==int and 0<=i<len(I) and type(q)==int and q>0
 PJ=tuple((j,p)for j,p in PJ);assert tuple(sorted(PJ))==PJ and len(PJ)==len(set(j for j,p in PJ)) and all(type(j)==type(p)==int and 0<=j<len(I) and p>0 and j!=i for j,p in PJ)and sum(p for j,p in PJ)==q
 def L(n):return log_int(n)
 a,b=I[i];h=[]
 for r in H:
  A=sum(r[a:b])
  if not A:continue
  val=q*L(A)[1]
  for j,p in PJ:
   u,v=I[j];B=sum(r[u:v]);assert B>0
   val-=p*L(B)[0]
  h.append(val)
 assert h;U=max(h);U=-((-U.numerator*10**6)//U.denominator)
 def mag(i):
  a,b=I[i];return m.mag(l,(P[a],P[b]))
 return Fm((mag(i),q),*[(mag(j),-p)for j,p in PJ]),U

def weighted_leaf(m,rel,S,x,G,kind=0,mode=0):
 px,py,P,fx,pp,ids,free,*V=x;assert px and py and len(set(px))==len(px) and len(set(py))==len(py) and all(type(k)==int and 0<=k<7 for k in px+py)
 P=weighted_path(P);br,adj=rg_rows(m,px,py)
 for l,p in [('x',px),('y',py)]:
  g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
 wr=set()
 for ax,p in enumerate((px,py)):wr.update((secant_ratio_rows if mode else weighted_ratio_rows)(m,ax,p,P[ax])[0])
 E0={tangent_row(rel[i],tuple(p))for i,p in fx};assert all(r[0]in (0,1)for r in pp);E1={product_row(m,tuple(px),tuple(py),r)for r in pp}
 R=tuple(sorted(S|br|wr|E0|E1));assert len(E0)==len(fx) and len(E1)==len(pp)
 if kind==0:
  v,s,_=recover_support(R,m.cap,ids,supplied=free);assert len(V)==1 and v==F(V[0]) and v>log_int(F(G).numerator)[1]-log_int(F(G).denominator)[0]
  print('WEIGHTED LEAF MATCH',str(v),math.exp(float(v)),len(ids),flush=True)
 else:
  assert kind==1 and not V;RX=[(Fm((a,1),(((m.n,1),),b)),b)for a,b in R];v,s,_=recover_support(RX,m.n,ids,supplied=free);assert v==F(1,10**6);print('WEIGHTED FARKAS MATCH',len(ids),flush=True)
 return len(ids),v

def check_interval_group(cl,origin,PK,group,G):
 PFX=group['P'];px,py=PFX;m,rel,S=setup_other_rank(PK,cl,origin);D={};B={}
 for mode,rec in group['L']:
  assert mode in (0,1,2)and rec[:2]==PFX;P=weighted_path(rec[2]);assert P not in D;D[P]=(mode,rec)
 for x in group['B']:
  P,ax,u,v=x;P=weighted_path(P);u=tuple(u);v=tuple(v);assert P not in B and P not in D and type(ax)==int and ax in (0,1);assert v==(u[2],u[3],u[0],u[1],u[5],u[4]);interval_form(u);B[P]=(ax,u,v)
 todo=[((),())];vis=set();n=0;vals=[]
 while todo:
  P=todo.pop();assert P not in vis;vis.add(P)
  if P in D:
   mode,x=D[P];w,v=weighted_leaf(m,rel,S,x,G,0,mode);n+=w;vals.append(v)
  else:
   assert P in B,('missing weighted path',P);ax,u,v=B[P]
   for c in (u,v):
    T=list(P);T[ax]=T[ax]+(c,);todo.append(tuple(T))
 assert vis==set(D)|set(B);assert len(vis)==2*len(B)+1
 print('INTERVAL GROUP EXACT',PFX,len(B),len(D),n,math.exp(float(min(vals))),flush=True)
 return n,min(vals)

def rank_cover(L,B):
 K={tuple(tuple(p)for p in P)for P in L};assert len(K)==len(L);D={}
 for a,b,axis in B:
  P=(tuple(a),tuple(b));assert axis in (0,1)and P not in K and P not in D;D[P]=axis
 todo=[((i,),(j,))for i in range(7)for j in range(7)];vis=set();nr=0
 while todo:
  P=todo.pop();assert P not in vis;vis.add(P)
  if P in K:
   nr+=math.factorial(7-len(P[0]))*math.factorial(7-len(P[1]));continue
  assert P in D,('missing order prefix',P)
  axis=D[P];rest=[k for k in range(7)if k not in P[axis]];assert rest
  for k in rest:
   p=list(P);p[axis]=p[axis]+(k,);todo.append(tuple(p))
 assert vis==K|set(D) and nr==math.factorial(7)**2
 print('RANK EXACT COVER',len(K),len(D),nr,flush=True)
P7=tuple(permutations(range(7)))
@lru_cache(None)
def full_rank_counts(i):
 p=P7[i];H=[];h=0
 for k in p:h|=1<<k;H.append(h)
 return tuple(tuple((h&(((1<<b)-1)^((1<<a)-1))).bit_count()for h in H)for a,b in Cmb(range(8),2))
@lru_cache(None)
def b_for_ratio(a,b):
 if not a:return -10**15
 v=F(a,b);h=log_int(v.numerator)[1]-log_int(v.denominator)[0];return -((-h.numerator*10**6)//h.denominator)
def ratio_mask(a,b,B):
 # a,b are numerator/denominator interval ids. Need true upper log constant <= stored B.
 out=0
 for i in range(len(P7)):
  C=full_rank_counts(i);A=C[a];D=C[b]
  if any(x and not y for x,y in zip(A,D)):continue
  nn,dd=0,1
  for x,y in zip(A,D):
   if y and x*dd>y*nn:nn,dd=x,y
  if nn and b_for_ratio(nn,dd)<=B:out|=1<<i
 return out
def product_mask(num,den,nn,dd):
 out=0;u=F(nn,dd);d=len(num);assert d==len(den) and d in (2,3)
 if d==2:
  for k in range(len(P7)):
   C=full_rank_counts(k);A,B=C[num[0]],C[num[1]];D,E=C[den[0]],C[den[1]]
   ok=True
   for i in range(7):
    for j in range(i,7):
     a=A[i]*B[j]+(A[j]*B[i]if i!=j else 0);b=D[i]*E[j]+(D[j]*E[i]if i!=j else 0)
     if a*u.denominator>b*u.numerator:ok=False;break
    if not ok:break
   if ok:out|=1<<k
 else:
  J=tuple(tuple(set(permutations(ii)))for ii in combinations_with_replacement(range(7),d))
  for k in range(len(P7)):
   C=full_rank_counts(k);A=[C[i]for i in num];B=[C[i]for i in den];ok=True
   for pp in J:
    a=sum(math.prod(A[i][p[i]]for i in range(d))for p in pp);b=sum(math.prod(B[i][p[i]]for i in range(d))for p in pp)
    if a*u.denominator>b*u.numerator:ok=False;break
   if ok:out|=1<<k
 return out


def verify_rectangles(cl,origin,PK,recs,weighted,G,check_groups=True):
 m,rel,S=setup_other_rank(PK,cl,origin);allmask=(1<<len(P7))-1;I=list(Cmb(range(8),2));lookup={};maxmask={}
 for ax,l,P in ((0,'x',m.X),(1,'y',m.Y)):
  for k,(a,b)in enumerate(I):lookup[m.mag(l,(P[a],P[b]))[0][0]]=(ax,k)
  for i in range(7):maxmask[(ax,I.index((i,i+1)))]=sum(1<<j for j,p in enumerate(P7)if p[0]==i)
 memo={};products={};rows=[0]*len(P7);ct=Counter();vals=[]
 def domain(row):
  if row in memo:return memo[row]
  a,B=row
  if len(a)==1:
   k,v=a[0];ax,i=lookup[k];assert v==-1 and B==0 and (ax,i)in maxmask;z=ax,maxmask[ax,i]
  else:
   assert len(a)==2 and sorted(v for k,v in a)==[-1,1]
   pp=next(lookup[k]for k,v in a if v==1);qq=next(lookup[k]for k,v in a if v==-1);assert pp[0]==qq[0];z=pp[0],ratio_mask(pp[1],qq[1],B)
  memo[row]=z;return z
 def inds(z):
  while z:
   k=(z&-z).bit_length()-1;yield k;z&=z-1
 for index,(mode,x)in enumerate(recs):
  val,n,e=replay_combined_leaf(m,rel,S,mode,x,G);vals.append(val);ct['weights']+=n;ct['certificates']+=1
  if mode<=1:px,py,ids,free,v=x;fx=[];pp=[]
  elif mode==2:px,py,fx,ids,free,v=x;pp=[]
  elif mode==3:px,py,fx,pp,ids,free,v=x
  else:raise ValueError(mode)
  br,adj=(nested_rg_rows(m,px,py)if mode==0 else rg_rows(m,px,py))
  for l,p in [('x',px),('y',py)]:
   g=adj[l][p[0]];br.add((g,0));br.add((Fm((g,-1)),0))
  fxr={tangent_row(rel[i],tuple(p))for i,p in fx};pr={product_row(m,tuple(px),tuple(py),r):r for r in pp}
  R=tuple(sorted(S|br|fxr|set(pr)));used=frozenset(R[j]for j in ids);mask=[allmask,allmask]
  for row in sorted(used-S-fxr):
   if row in pr:
    ax,a,b,nn,dd=pr[row];k=(tuple(a),tuple(b),nn,dd)
    if k not in products:products[k]=product_mask(*k)
    mask[ax]&=products[k]
   else:
    ax,z=domain(row);mask[ax]&=z
  for ax,p in enumerate((px,py)):
   for j,k in enumerate(P7):
    if k[:len(p)]==tuple(p):assert mask[ax]>>j&1
  assert all(mask);gain=sum((mask[1]&~rows[i]).bit_count()for i in inds(mask[0]))
  for i in inds(mask[0]):rows[i]|=mask[1]
  print('RECT CERT MATCH',index,mask[0].bit_count(),mask[1].bit_count(),'new cells',gain,'weights',n,flush=True)
 ct['rank_rows']=len(memo);ct['product_rows']=len(products)
 for z in weighted:
  PFX=z['P'];ct['weighted_trees']+=1;ct['weighted_leaves']+=len(z['L'])+len(z.get('Z',[]));ct['weighted_branches']+=len(z['B']);
  if check_groups:
   num,vv=check_interval_group(cl,origin,PK,z,G);vals.append(vv);ct['weighted_weights']+=num
  xy=[sum(1<<i for i,p in enumerate(P7)if p[:len(v)]==tuple(v))for v in PFX];assert all(xy);gain=sum((xy[1]&~rows[i]).bit_count()for i in inds(xy[0]));print('WEIGHTED RECT MATCH',PFX,xy[0].bit_count(),xy[1].bit_count(),'new cells',gain,flush=True)
  for i in inds(xy[0]):rows[i]|=xy[1]
 assert all(r==allmask for r in rows)
 print('RECT EXACT COMPLETE',cl,origin,len(P7),len(P7),'pairs',len(P7)**2,'uncovered',0,dict(ct),'min log',str(min(vals)),'display',math.exp(float(min(vals))),flush=True)
 return min(vals)



def read_ref(folder,r):
 from pathlib import Path
 assert Path(r['file']).name==r['file'];b=(folder/r['file']).read_bytes()
 assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'],r['file']
 return b

def verify_folder(folder,mode,which):
 from pathlib import Path
 folder=Path(folder);M=json.loads((folder/'manifest.json').read_text());assert M['format']=='C4 chart123 full exact strict G39.8 coverage v1';G=F(M['threshold']);assert G==F('199/5');H=F(M['stronger_rational_lower']);assert H==F('39800049/1000000')
 PK=json.loads(read_ref(folder,M['flag_packet']));L=[];groups=[]
 for r in M['ordinary_parts']:
  z=json.loads(read_ref(folder,r));assert len(z)==r['count'];L.extend(z)
 for i,g in enumerate(M['groups']):
  A=[]
  for r in g['parts']:
   z=json.loads(read_ref(folder,r));assert len(z)==r['count'];A.extend(z)
  b=json.loads(read_ref(folder,g['branches']));P=g['prefix'];assert len(A)==g['leaves'] and len(b)==g['branches']['count']
  groups.append({'P':P,'L':A,'B':b})
 assert len(L)==33 and len(groups)==18
 assert sum(len(g['L'])for g in groups)==178 and sum(len(g['B'])for g in groups)==160
 assert sum(len(x[1][4])for x in L)==9735 and sum(len(x[1][5])for g in groups for x in g['L'])==52184
 assert all(len(g['P'][0])==len(g['P'][1])==7 for g in groups[-4:])
 logH=log_int(H.numerator)[1]-log_int(H.denominator)[0]
 if mode in ('all','ordinary'):
  v=verify_rectangles(4,123,PK,L,groups,G,mode=='all')
  assert v>logH
  if mode=='all':assert v==F(M['min_log_lower'])
  else:print('ORDINARY AND RANK COVER VERIFIED; group domains require separate exact trees',flush=True)
 elif mode in ('groups','group'):
  Q=range(len(groups))if mode=='groups'else which;vals=[];w=0
  for i in Q:
   print('CHECK GROUP',i,flush=True);n,v=check_interval_group(4,123,PK,groups[i],G);assert v>logH;vals.append(v);w+=n
  if mode=='groups':assert w==52184 and min(vals)==F(M['min_log_lower'])
 else:raise ValueError(mode)
 print('ALL PASS',mode,flush=True)

if __name__=='__main__':
 import argparse
 from pathlib import Path
 a=argparse.ArgumentParser();a.add_argument('folder',nargs='?',default=str(Path(__file__).parent));a.add_argument('--mode',choices=('all','ordinary','groups','group'),default='all');a.add_argument('--group',type=int,nargs='+');z=a.parse_args();assert z.mode!='group'or z.group and all(0<=i<18 for i in z.group)and len(set(z.group))==len(z.group)
 verify_folder(z.folder,z.mode,z.group)
