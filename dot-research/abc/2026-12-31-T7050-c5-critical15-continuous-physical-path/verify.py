"""Exact continuous insertion path via rational/quadratic-algebraic score-ray wall roots."""
import itertools as I,json,math,collections
from pathlib import Path
from fractions import Fraction as F
from core import dot,mask,kernel,row,catalogue
from circuits import verify
D=Path(__file__).parent
C=I.combinations
def prim(v):
 k=math.gcd(*v);return tuple(a//k for a in v)if k else tuple(v)
def poly(w,x,y):
 d=[b-a for a,b in zip(x,y)]
 v=[dot(w[:3],x)+w[3]+w[4]*dot(x,x),dot(w[:3],d)+2*w[4]*dot(x,d),w[4]*dot(d,d)]
 q=math.lcm(*(F(a).denominator for a in v));return prim([int(a*q)for a in v])
def rational(r):return ('r',r.numerator,r.denominator)
def roots(p):
 c,b,a=p
 if a==0:return {rational(F(-c,b))}if b else set()
 if a<0:c,b,a=-c,-b,-a
 c,b,a=prim((c,b,a));D=b*b-4*a*c
 if D<0:return set()
 r=math.isqrt(D)
 if r*r==D:return {rational(F(-b+s*r,2*a))for s in(-1,1)}
 return {('i',c,b,a,s)for s in(-1,1)}
def interval(t,bits):
 if t[0]=='r':
  x=F(t[1],t[2]);return x,x
 _,c,b,a,s=t;D=b*b-4*a*c;q=1<<bits;k=math.isqrt(D*q*q);l=F(k,q);h=F(k+1,q)
 if s<0:l,h=-h,-l
 return (l-b)/(2*a),(h-b)/(2*a)
def sign(p,t):
 a,b,c=p;z=a+b*t+c*t*t;return (z>0)-(z<0)
def setup(X):
 B=X['base'];P=[p for i,p in enumerate(B)if i not in X['removed']];sc=max(abs(x)for p in B for x in p);n=14;FULL=mask(range(n+1));Y=[row([*[F(x,sc)for x in p],F(1),F(dot(p,p),sc*sc)])for p in P]+[[0,0,0,0,1]]
 R=[];M=[{}, {}, {}]
 for J in C(range(n+1),4):
  w=kernel([Y[i]for i in J]);assert any(w);z=[dot(w,p)for p in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
  for u,v,s in ((a,b,1),(b,a,-1)):
   if u>>n:continue
   Z=[i for i in range(n)if not (u|v)>>i&1];L=[[],[],[]]
   for h in range(1,4):
    if u.bit_count()>h:continue
    for J0 in C(Z,h-u.bit_count()):
     t=u|mask(J0);M[h-1][t]=M[h-1].get(t,0)|u|v;L[h-1].append(t)
   if any(L):R.append(([s*x for x in w],L))
 truth=[{t for t,v in A.items()if v==FULL}for A in M];R0=[]
 for w,L in R:
  A=[set(x for x in L[k]if x in truth[k])for k in range(3)]
  if any(A):R0.append((w,A))
 return R0,P,sc
def report(R,S):
 T=set();E=set()
 for (w,L),sign in zip(R,S):
  if sign>0:
   E.update(t|(1<<14)for t in L[0]);T.update(t|(1<<14)for t in L[1])
  elif sign<0:E.update(L[1]);T.update(L[2])
 H=[mask(J)for J in C(range(15),5)if all(mask(K)not in T for K in C(J,3))]
 return dict(triples=sorted(T),pair_neighbors=[i for i in range(14)if (1<<i)|(1<<14)in E],safe5=H)
def path(R,x,y,name):
 P=[poly(w,x,y)for w,A in R];RT=[roots(p)for p in P];allr=set()
 for t in set.union(*RT):
  b=8
  while True:
   l,h=interval(t,b)
   if h<=0 or l>=1:break
   if 0<l<=h<1:allr.add(t);break
   b+=8
 bits=8
 while True:
  Z=sorted((interval(t,bits),t)for t in allr)
  if all(0<l<=h<1 for (l,h),t in Z)and all(Z[i][0][1]<Z[i+1][0][0]for i in range(len(Z)-1)):break
  bits+=8
 Q=[(F(0),F(0))]+[I for I,t in Z]+[(F(1),F(1))];S=[];B=[]
 # Open interval samples, endpoint scores, and every exact event root score.
 for j in range(len(Q)-1):
  u=(Q[j][1]+Q[j+1][0])/2;s=[sign(p,u)for p in P];S.append(s);B.append(dict(kind='interval',j=j,t=str(u),**report(R,s)))
 E=[]
 for j,(_,t)in enumerate(Z):
  s=[0 if t in rt else S[j][i]for i,rt in enumerate(RT)]
  # All nonzero signs are continuous across this event, known from neighboring exact cell.
  assert all(a==0 or a==S[j+1][i]for i,a in enumerate(s))
  E.append(dict(kind='event',j=j,root=t,bounds=list(map(str,Z[j][0])),**report(R,s)))
 A=report(R,[sign(p,F(0))for p in P]);C0=report(R,[sign(p,F(1))for p in P])
 bad=[(q['kind'],q['j'],len(q['safe5']))for q in B+E if q['safe5']]
 print(name,'events',len(E),'intervals',len(B),'isolation bits',bits,'bad',bad,'endpoint holes',len(A['safe5']),len(C0['safe5']), 'endpoint traces',len(A['triples']),len(C0['triples']), 'neighbor change',A['pair_neighbors'],C0['pair_neighbors'],flush=True)
 return dict(name=name,x=list(map(str,x)),y=list(map(str,y)),isolation_bits=bits,roots=[(t,list(map(str,I)))for I,t in Z],endpoint_x=A,endpoint_y=C0,intervals=B,events=E,bad=bad)
def run():
 X=json.load(open(D/'input.json'));R,P,sc=setup(X);A=[F(x,sc)for x in X['new']];B=[F(x,sc)for x in X['variant']];C0=[F(x)for x in X['far_normalized']]
 for x,y in ((A,B),(A,C0),(B,C0)):
  d=[b-a for a,b in zip(x,y)];j=next(i for i,v in enumerate(d)if v)
  for p in P:
   q=[F(a,sc)for a in p];t=(q[j]-x[j])/d[j]
   assert not(0<=t<=1 and q==[a+t*v for a,v in zip(x,d)])
 O=[path(R,A,B,'neighbor-change'),path(R,A,C0,'far-critical'),path(R,B,C0,'variant-to-far')]
 # Entire first line retains a common nonneighbor safe triple; any two different
 # inserted labels on this continuum therefore have the same protected safe five.
 G=mask((3,5,8));assert all(G not in L[2]for w,L in R)
 W=O[0];assert not W['bad']
 for q in [W['endpoint_x'],W['endpoint_y']]+W['intervals']+W['events']:
  assert not q['safe5'] and not({3,5,8}&set(q['pair_neighbors']))
 W['pair_relocation_safe_core']=[3,5,8]
 # Independent actual endpoint witness/circuit replay.
 for q,v in zip(['first','variant','far'],[A,B,C0]):
  Q=[[F(x,sc)for x in p]for p in P]+[v];T,_,_=catalogue(Q);h=[J for J in C(range(15),5)if all(mask(K)not in T for K in C(J,3))];assert not h
  k=math.lcm(*(z.denominator for p in Q for z in p));Z=[[int(z*k)for z in p]for p in Q];Y=[[*p,1,dot(p,p)]for p in Z]+[[0,0,0,0,1]];T2,nc=verify(Y,lastplus=False);assert set(T2)==T
  E,_=verify(Y,k=2,lastplus=False);pair=[i for i in range(14)if mask((i,14))in E];print('ACTUAL endpoint',q,len(T),len(h),pair,nc,flush=True)
  for w in O:
   if w['x']==list(map(str,v)):assert w['endpoint_x']['triples']==sorted(T)and w['endpoint_x']['pair_neighbors']==pair
   if w['y']==list(map(str,v)):assert w['endpoint_y']['triples']==sorted(T)and w['endpoint_y']['pair_neighbors']==pair
 (D/'replay.json').write_text(json.dumps(O,indent=2,sort_keys=True))
if __name__=='__main__':run()
