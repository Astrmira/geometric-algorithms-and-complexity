#!/usr/bin/env python3
"""Exact standard-library verifier and optional fixed rank-cap20 physical packing decoder."""
import collections,json,hashlib,sys
from fractions import Fraction as Q
def chart(C):
 V=C['active'];idx={v:i for i,v in enumerate(V)};n=len(V);p={}
 for r,w in C['residual_rows']:
  x=sum(1<<idx[v] for v in r);b=1
  while x:
   j=x.bit_length()-1
   if j in p:x^=p[j][0];b^=p[j][1]
   else:p[j]=(x,b);break
  else:assert b==0
 x0=0
 for k in sorted(p):
  if (p[k][0]&x0).bit_count()%2!=p[k][1]:x0|=1<<k
 K=[]
 for j in range(n):
  if j in p:continue
  x=1<<j
  for k in sorted(p):
   if (p[k][0]&x).bit_count()%2:x|=1<<k
  K.append(x)
 A=[sum(1<<idx[v] for v in r) for r,w in C['residual_rows']]
 assert len(K)+len(p)==n and all((a&x0).bit_count()%2==1 for a in A) and all((a&x).bit_count()%2==0 for a in A for x in K)
 return x0,K,{v:sum(((x>>idx[v])&1)<<i for i,x in enumerate(K)) for v in C['high']}
def independent(vectors):
 B={}
 for x in vectors:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
  else:return False
 return True
def image_basis(vectors):
 B={}
 for x in vectors:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return list(B.values())
def verify(p,q,decode=False,full=False):
 C=json.load(open(p));D=json.load(open(q));assert hashlib.sha256(open(p,'rb').read()).hexdigest()==D['parent_sha']
 V=C['active'];H=C['high'];R=[tuple(r) for r,w in C['residual_rows']];F=collections.defaultdict(set)
 for i,r in enumerate(R):
  for v in r:F[v].add(i)
 de=dict(C['deficit']);z=dict((v,Q(x)) for v,x in D['z']);y=list(map(Q,D['y']));b=Q(C['joint_b']);t=Q(D['t']);u=list(map(Q,D['dual_u']));ub=list(map(Q,D['dual_upper']));uv=dict(zip(V,u[:len(V)]));ul=u[len(V)];uc=u[len(V)+1:];cuts=D['cuts'];hi={v:i for i,v in enumerate(H)}
 x0,K,norm=chart(C);assert dict((v,int(x,16)) for v,x in D['chart_norms'])==norm
 assert b==Q(C['N'],200) and set(z)==set(H) and all(0<=a<=1 for a in z.values()) and all(sum(y[r] for r in F[v])>=de.get(v,0)*(1-z.get(v,0)) for v in V) and sum(y)<=b
 assert all(set(J)<=set(H) and len(J)==len(set(J)) and independent(norm[v] for v in J) for J in cuts)
 # Greedy independent set maximum over all omitted epigraph inequalities.
 J=[]
 for v in sorted(H,key=lambda v:(-z[v],v)):
  if independent([norm[j] for j in J]+[norm[v]]):J.append(v)
 assert sum(z[v] for v in J)<=t
 assert len(u)==len(V)+1+len(cuts) and len(ub)==len(H) and all(a<=0 for a in u+ub)
 assert all(-de[v]*uv[v]+sum(uc[i] for i,J in enumerate(cuts) if v in J)+ub[hi[v]]<=0 for v in H)
 assert all(-sum(uv[v] for v in r)+ul==0 for r in R) and -sum(uc)<=1
 assert -sum(de.get(v,0)*uv[v] for v in V)+b*ul+sum(ub)==t
 keep=sorted(v for v in H if z[v]>=Q(1,2));rank=len(image_basis(norm[v] for v in keep));allrank=len(image_basis(norm.values()))
 out=dict(name=C['name'],rank_high=allrank,rank_rounded=rank,count_rounded=len(keep),lovasz=str(t),exact=True,cuts=len(cuts))
 if full:keep=sorted(H);rank=allrank;out['decode_scope']='full high projection';out['decode_rank']=rank
 if decode and rank<=20:
  # This specialized exact branch score is allowed ONLY on a directly verified private mixed-row structure.
  L=set(C['low']);HH=set(H);mass=dict(C['class_mass']);wr={tuple(r):w for r,w in C['residual_rows']};fixed=dict(C['pins'])
  mixed=[r for r in R if set(r)&L and set(r)&HH];low=[r for r in R if set(r)<=L];high=[r for r in R if set(r)<=HH]
  assert len(mixed)+len(low)+len(high)==len(R)
  for r in mixed:assert len(set(r)&HH)==1 and len(set(r)&L)>=1 and all(len(F[v])==1 for v in r if v in L)
  lowbank={v for v in C['packing'] if all(R[j] in low for j in F[v])}
  assert all(sum(v in lowbank for v in r)==1 for r in low)
  idx={v:i for i,v in enumerate(V)};ki={v:i for i,v in enumerate(keep)}
  off=sum(((x0>>idx[v])&1)<<ki[v] for v in keep)
  B=image_basis(sum(((x>>idx[v])&1)<<ki[v] for v in keep) for x in K);assert len(B)==rank
  rm=[(sum(1<<ki[v] for v in r if v in ki),wr[r]) for r in high]
  best=C['N']+1;bestword=None;valid=0;checks=0;word=off;prev=0
  for i in range(1<<rank):
   g=i^(i>>1)
   if i:word^=B[(g^prev).bit_length()-1]
   prev=g;loss=0
   for m,w in rm:
    c=(word&m).bit_count();checks+=1
    if c>1:break
    if c==0:loss+=w
   else:
    valid+=1
    if loss<best:best=loss;bestword=word
  if bestword is None:
   out.update(rank_profiles=1<<rank,packing_profiles=valid,high_row_tests=checks,physical_decode='exact NO' if full else 'restricted no packing')
   print(json.dumps(out));return out
  chosen={v for v in keep if (bestword>>ki[v])&1}
  for r in mixed:
   if not chosen.intersection(r):chosen.add(min(set(r)&L))
  chosen |= lowbank;chosen|={v for v,b in fixed.items() if b}
  initial={tuple(r):w for r,w in C['initial_rows']};counts={r:sum(v in chosen for v in r) for r in initial};assert max(counts.values())<=1
  Dphys=sum(w for r,w in initial.items() if counts[r]==0);W=sum(mass.get(v,0) for v in chosen);assert 3*W==C['N']-Dphys and best==Dphys
  out.update(rank_profiles=1<<rank,packing_profiles=valid,high_row_tests=checks,physical_W=W,physical_D=Dphys,selected_normalized_classes=sorted(chosen))
 elif decode:out.update(physical_decode='UNKNOWN cap20')
 print(json.dumps(out));return out
if __name__=='__main__':verify(sys.argv[1],sys.argv[2],len(sys.argv)>3 and sys.argv[3] in ('--decode','--full-decode'),len(sys.argv)>3 and sys.argv[3]=='--full-decode')
