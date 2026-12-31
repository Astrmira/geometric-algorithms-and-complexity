import sys,json,itertools,math,collections,hashlib
from fractions import Fraction as F
from pathlib import Path
C=itertools.combinations;sys.path.insert(0,sys.argv[1]);from core import det,dot,mask,catalogue
from codim import truth_witnesses
def chart(P,p):
 # Rational S³ projection with positive scaling, orthogonal Householder maps label p to north.
 T=max(abs(x)for a in P for x in a);X=[]
 for q in P:
  r=dot(q,q);d=r+T*T;X.append([F(2*T*x,d)for x in q]+[F(r-T*T,d)])
 X.append([F(0),F(0),F(0),F(1)]);e=[F(0),F(0),F(0),F(1)];v=[x-y for x,y in zip(X[p],e)];s=dot(v,v)
 Z=[]
 for i,x in enumerate(X):
  if i==p:continue
  if s:x=[a-F(2)*dot(v,x)/s*b for a,b in zip(x,v)]
  assert dot(x,x)==1 and x[-1]!=1
  Z.append([a/(1-x[-1])for a in x[:3]])
 return Z
def check(B):
 P=B['P'];n=len(P);m=n+1;A=[[1,*p,dot(p,p)]for p in P]+[[0,0,0,0,1]];J5=list(C(range(m),5));I={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
 def sg(J):return (1 if ds[I[tuple(sorted(J))]]>0 else -1)*(-1)**sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))
 def faces(V):
  F=[J for J in C(V,4)if len({sg(J+(w,))for w in V if w not in J})==1]
  return {k:set(mask(J)for X in F for J in C(X,k))for k in [1,2,3,4]}
 V=list(range(m));G=faces(V);R=collections.defaultdict(set);new=[]
 for p in V:
  E=faces([i for i in V if i!=p])[2];old={e for e in G[2]if not(e>>p&1)};assert old<=E
  for e in E-old:R[e].add(p)
  new.append(len(E-old))
 absent=set()
 for J in C(V,6):
  co=[(-1)**i*ds[I[J[:i]+J[i+1:]]]for i in range(6)];a=mask(j for j,c in zip(J,co)if c>0);b=mask(J)^a
  for h,k in [(a,b),(b,a)]:
   if h.bit_count()>3:continue
   for W in C([j for j in V if j not in J],3-h.bit_count()):absent.add(h|mask(W))
 cap={mask(J)for J in C(V,3)}-absent
 assert cap==G[3]|{e|(1<<p)for e,ws in R.items()for p in ws}
 vals=[];h=0
 for p in V:
  deg=sum(e>>p&1 for e in G[2]);f3=sum(t>>p&1 for t in G[3]);assert f3==3*deg-6
  pends=sum(len(ws)for e,ws in R.items()if e>>p&1)
  q=len(cap)-f3-new[p]-pends;O={T for T in cap if not(T>>p&1)};assert q==len(O)
  bad=sum(not any(mask(T)in O for T in C(J,3))for J in C([i for i in V if i!=p],5))
  vals.append(dict(p=p,ordinary_triplets=q,safe_fives=bad,degree=deg,link_triangles=f3,delete_gains=new[p],endpoint_repairs=pends));h+=q
 assert h==(m-3)*len(cap)
 # Actual physical ordinary oracle original pole plus two rational alternate charts.
 tr,_,checks=truth_witnesses(P);O={T for T in cap if not(T>>n&1)};assert O=={mask(T)for T in C(range(n),3)if tr[mask(T)]}
 actual=[n]
 for p in [0,n//2]:
  Q=chart(P,p);J=[i for i in V if i!=p];Y,ch,_=catalogue(Q);assert {mask(J[i]for i in range(n)if t>>i&1)for t in Y}=={T for T in cap if not(T>>p&1)};actual.append(p);checks+=ch
 return dict(name=B['name'],m=m,faces=[len(G[k])for k in [1,2,3,4]],generalized_triples=len(cap),repair_paths=sum(map(len,R.values())),all_pole=vals,actual_chart_poles=actual,actual_score_checks=checks)
B=json.load(open(Path(sys.argv[1])/'banks.json'));R=[]
for b in B:
 r=check(b);R.append(r);print(b['name'],r['faces'],r['generalized_triples'],[x['ordinary_triplets']for x in r['all_pole']],[x['safe_fives']for x in r['all_pole']],flush=True)
s=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),flush=True);print('RAW',s,end='')
