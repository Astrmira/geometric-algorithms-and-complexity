import json,collections,hashlib,time,itertools,sys
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
q=json.load(open(sys.argv[2]));MT=q['material_types'];RT=q['row_types'];C=q['quotient_rows'];n=len(C)
assert n==1680 and N==24*n and collections.Counter(MT)==collections.Counter({i:24 for i in range(n)}) and collections.Counter(RT)==collections.Counter({i:24 for i in range(n)})
adj=[[] for v in MT]
for i,row in enumerate(R):
 assert sorted(MT[v] for v in row)==C[RT[i]]
 for v in row:adj[v].append(RT[i])
inv={}
for v,T in enumerate(MT):assert inv.setdefault(T,tuple(sorted(adj[v])))==tuple(sorted(adj[v]))
piv={}
for row in C:
 d={v:F(1) for v in row}
 while d:
  k=min(d);z=d[k]
  if k not in piv:piv[k]={j:u/z for j,u in d.items()};break
  for j,u in piv[k].items():
   v=d.get(j,F(0))-u*z
   if v:d[j]=v
   else:d.pop(j,None)
free=[i for i in range(n) if i not in piv];assert len(free)==448
V={v:{i:F(1)} for i,v in enumerate(free)}
for k in sorted(piv,reverse=True):
 d={}
 for j,c in piv[k].items():
  if j==k:continue
  for i,b in V[j].items():
   u=d.get(i,F(0))-b*c
   if u:d[i]=u
   else:d.pop(i,None)
 V[k]=d
for row in C:
 s={}
 for t in row:
  for i,v in V[t].items():s[i]=s.get(i,F(0))+v
 assert not any(s.values())
# pivot keys: moments i*d+j (i<=j); means d*d+i; RHS - handled separate.
dim=len(free);eq=[];cols=set()
for t in range(n):
 v=V[t];keys=sorted(v)
 a={i*dim+j:v[i]*v[j]*(1 if i==j else 2) for i,j in itertools.combinations_with_replacement(keys,2)}
 a.update({dim*dim+i:-u for i,u in v.items()})
 assert all(a.values())
 eq.append(a);cols.update(a)
print('V support histogram',dict(sorted(collections.Counter(map(len,V.values())).items())),'moment actual columns',len(cols),'eq nnz',sum(map(len,eq)),flush=True)
CAP=3000000;BIT=128;TIME=60;START=time.monotonic();updates=0;P={};PC={};maxbits=0;conf=None
for i,row in enumerate(eq):
 d=row.copy();b=F(2);c={i:F(1)}
 while d:
  k=min(d);z=d[k]
  if k not in P:
   P[k]=({j:u/z for j,u in d.items()},b/z);PC[k]={j:u/z for j,u in c.items()}
   vals=list(P[k][0].values())+[P[k][1]]+list(PC[k].values())
   maxbits=max(maxbits,max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for v in vals))
   break
  a,h=P[k];b-=h*z
  for src,dst in [(a,d),(PC[k],c)]:
   updates+=len(src)
   for j,u in src.items():
    v=dst.get(j,F(0))-u*z
    if v:dst[j]=v
    else:dst.pop(j,None)
  if updates>CAP or maxbits>BIT or time.monotonic()-START>TIME:
   print('UNKNOWN CAP',i,len(P),updates,maxbits,time.monotonic()-START,flush=True);raise SystemExit
 if not d and b:
  conf=(i,c,b);break
if conf:
 i,c,b=conf;d={}
 for t,u in c.items():
  for j,v in eq[t].items():d[j]=d.get(j,F(0))+u*v
 assert not any(d.values()) and 2*sum(c.values())==b!=0
 print('INCONSISTENT certified rank prefix',len(P),'updates',updates,'maxbits',maxbits,'support',len(c),'certificate',[[i,u.numerator,u.denominator] for i,u in sorted(c.items())],'b',str(b),flush=True)
else:
 # set nonpivot coords zero and exact backwards solve
 x={}
 for k in sorted(P,reverse=True):
  row,b=P[k];x[k]=b-sum(u*x.get(j,F(0)) for j,u in row.items() if j!=k)
 assert all(sum(u*x.get(j,F(0)) for j,u in a.items())==2 for a in eq)
 X=[[j,u.numerator,u.denominator] for j,u in sorted(x.items()) if u];print('CONSISTENT verified',len(eq),'equations rank',len(P),'updates',updates,'maxbits',maxbits,'nnz',len(X),'witness_hash',hashlib.sha256(json.dumps(X,separators=(',',':')).encode()).hexdigest(),flush=True)
 print('WITNESS',json.dumps(X,separators=(',',':')),flush=True)
