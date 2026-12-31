from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import det,mask,dot,catalogue
from circuits import verify
import collections,json
D=Path(__file__).parent
def sign(x):return (x>0)-(x<0)
def one(B,controls=None):
 P=B['P'];n=len(P);N=n+1;Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
 A5=list(C(range(N),5));mi={mask(I):j for j,I in enumerate(A5)};S=[sign(det([Y[i]for i in I]))for I in A5];assert all(S)
 def chi(A,i,j):
  z=(A>>(i+1)).bit_count()+(A>>(j+1)).bit_count()+(i>j)
  return S[mi[A|(1<<i)|(1<<j)]]*(-1 if z&1 else 1)
 valid=[];invalid=[];relation_checks=0
 for q,J in enumerate(A5):
  m=mask(J);O=[i for i in range(N)if not m>>i&1];witness=None
  for i,j in C(J,2):
   A=m^(1<<i)^(1<<j);K=O[0];s=chi(A,i,K)*chi(A,j,K)
   for l in O[1:]:
    relation_checks+=1
    if chi(A,i,l)*chi(A,j,l)!=s:
     # Verify the actual three-term signed identity obstruction using the four labels explicitly.
     t1=chi(A,i,j)*chi(A,K,l);t2=-chi(A,i,K)*chi(A,j,l);t3=chi(A,i,l)*chi(A,j,K)
     assert t2==t3==-t1
     witness=(A,i,j,K,l);break
   if witness:break
  if witness:invalid.append([m,*witness])
  else:valid.append(q)
 assert len(valid)+len(invalid)==len(A5)
 # First true trace catalogue: compatible raw score rays. Second: every signed circuit.
 triples=list(C(range(n),3));TM=[mask(T)for T in triples];ti={m:j for j,m in enumerate(TM)}
 F5=[mask(I)for I in C(range(n),5)];fi={m:i for i,m in enumerate(F5)};CV=[]
 for t in triples:
  v=mask(t);CV.append(sum(1<<fi[v|mask(J)]for J in C(set(range(n))-set(t),2)))
 def cov(cnt):
  q=[j for j,k in enumerate(cnt)if k];m=0
  for j in q:m|=CV[j]
  return len(F5)-m.bit_count(),len(q),set(TM[j]for j in q)
 A4=list(C(range(N),4));R=[];up=[[]for _ in A5]
 for q,J in enumerate(A4):
  m=mask(J);L=[]
  for k in range(N):
   if m>>k&1:continue
   i=mi[m|(1<<k)];e=-1 if (m>>(k+1)).bit_count()%2 else 1
   L.append((k,i,e));up[i].append(q)
  R.append((J,L))
 def ray(q,flip=-1):
  I,A=R[q];P=[];O=[]
  for j,i,s in A:
   a=S[i]*s*(-1 if i==flip else 1);(P if a>0 else O).append(j)
  X=[j for j in I if j<n];T=[]
  for p,o in ((P,O),(O,P)):
   if n in p or len(p)>3:continue
   T.extend(ti[mask(p+list(J))]for J in C(X,3-len(p)))
  return T
 R0=[ray(q)for q in range(len(A4))];rc=[0]*len(TM)
 for X in R0:
  for j in X:rc[j]+=1
 C6=list(C(range(N),6));CR=[];cp=[];cu=[[]for _ in A5]
 def block(m,p):
  q=m^p;out=[]
  O=[i for i in range(n)if not m>>i&1]
  for a,b in((p,q),(q,p)):
   if a>>n or a.bit_count()>3:continue
   out.extend(ti[a|mask(J)]for J in C(O,3-a.bit_count()))
  return out
 cc=[0]*len(TM)
 for i,J in enumerate(C6):
  A=[mi[mask(J[:k]+J[k+1:])]for k in range(6)];p=mask(j for k,j in enumerate(J)if S[A[k]]*(-1)**k>0);m=mask(J)
  CR.append((m,p));z=block(m,p);cp.append(z)
  for k,u in enumerate(A):cu[u].append((i,J[k]))
  for t in z:cc[t]+=1
 r0=cov(rc);c0=cov([1-int(x>0)for x in cc]);U,_,_=catalogue([[F(x)for x in p]for p in P]);W,nc=verify(Y,lastplus=False);assert r0==c0 and r0[2]==set(W)==U
 hist=collections.Counter();diff=0;results=[]
 for i in valid:
  d=collections.Counter()
  for q in up[i]:
   d.subtract(R0[q]);d.update(ray(q,i))
  r=cov([x+d[j]for j,x in enumerate(rc)])
  d=collections.Counter()
  for q,k in cu[i]:
   m,p=CR[q];d.subtract(cp[q]);d.update(block(m,p^(1<<k)))
  c=cov([1-int(x+d[j]>0)for j,x in enumerate(cc)])
  # For real realizations both catalogues must agree. Do not infer physical realization from agreement.
  if r!=c:diff+=1
  hist[(r[0],r[1],c[0],c[1])]+=1
  results.append(dict(basis=mask(A5[i]),ray_safe=r[0],ray_triples=r[1],circuit_safe=c[0],circuit_triples=c[1],catalogue_agreement=r==c))
 O=dict(name=B['name'],N=n,base_safe=r0[0],base_triples=r0[1],rank_minors=len(A5),gp_allowed=len(valid),gp_forbidden=len(invalid),ratio_checks=relation_checks,base_circuits=nc,possible_switches=results,invalid_witnesses=invalid,abstract_catalogue_disagreements=diff,ray_safe_lower_bound=min(q['ray_safe']for q in results),circuit_safe_lower_bound=min(q['circuit_safe']for q in results),hist=[[list(k),v]for k,v in sorted(hist.items())])
 if controls:
  Z=[]
  for X in controls:
   Q=X['P'];V=[[*p,1,dot(p,p)]for p in Q]+[[0,0,0,0,1]]
   T=[sign(det([V[j]for j in I]))for I in A5];assert all(T)
   ch=[i for i,(a,b)in enumerate(zip(S,T))if a!=b];assert len(ch)==1 and ch[0]in valid
   A,raw,W=catalogue([[F(x)for x in p]for p in Q]);G,nc=verify(V,lastplus=False);assert A==set(G)
   H=sum(all(mask(t)not in A for t in C(f,3))for f in C(range(n),5))
   R=next(z for z in results if z['basis']==mask(A5[ch[0]]))
   assert R['ray_safe']==R['circuit_safe']==H and R['ray_triples']==R['circuit_triples']==len(A)
   Z.append(dict(basis=R['basis'],actual_triples=len(A),actual_safe_fives=H,circuits=nc,raw_scores=raw))
  O['physical_controls']=Z
 return O
if __name__=='__main__':
 X=json.load(open(D/'banks.json'));O=[]
 L=json.load(open(D/'physical.json')) if (D/'physical.json').exists() else {}
 for B in X:
  z=one(B,L.get(B['name']));O.append(z)
  print(B['name'],z['rank_minors'],z['gp_allowed'],z['gp_forbidden'],z['ray_safe_lower_bound'],z['circuit_safe_lower_bound'],z['abstract_catalogue_disagreements'],flush=True)
 (D/'replay.json').write_text(json.dumps(O,indent=2,sort_keys=True))
