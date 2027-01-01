#!/usr/bin/env python3
"""Exact standard-library checker of full constant/coordinate/parabola flag entropy support."""
from model import *
from pathlib import Path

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


def audit_packet(o,G=F(839,25)):
 cl=o['class'];origin=o['origin'];assert (cl,origin)==(0,63)
 pairs=order_pairs(W0[cl]);m,R=rows_for(W0[cl],*pairs[origin]);rel,counts,bad=complete_flag_relations(m);assert not bad
 old=set(pos_relations(m));extra=[];nnew=0
 assert o['base']==sorted(set(o['base'])) and all(0<=i<len(R)for i in o['base'])
 for i,ps in o['extra']:
  assert type(i)==int and 0<=i<len(rel) and len(ps)==len(rel[i][1])
  assert all(type(x)==int and x>=0 for x in ps) and sum(ps)>0
  nnew+=rel[i] not in old;extra.append(tangent_row(rel[i],tuple(ps)))
 S=tuple(sorted([R[i]for i in o['base']]+extra));assert len(S)==len(set(S))
 v,_,_=recover_support(S,m.cap,list(range(len(S))),supplied=o['free'])
 assert v==F(o['bound']) and v>log_bounds(F(G),800)[1]
 print('FLAG EXACT',cl,origin,'positive weights',len(S),'base',len(o['base']),'extra',len(extra),'new complete flag relations selected',nnew,'rational log lower',str(v),flush=True)
 return cl,origin,v
def actual_flag_control(stocks):
 N=0
 for rec in stocks:
  P=[tuple(map(F,r))for r in rec['P']];X=tuple(sorted(range(8),key=lambda i:P[i][0]));Y=tuple(sorted(range(8),key=lambda i:P[i][1]));m,R=rows_for(rec['orientation_code'],X,Y);new,c,bad=complete_flag_relations(m);assert not bad
  ext=set(new)-set(pos_relations(m));vals={}
  for (l,t),j in m.terms.items():
   if l in ('x','y'):ax=int(l=='y');x=P[t[1]][ax]-P[t[0]][ax]
   elif l=='A':x=determinant([[1,*P[i]]for i in t])
   elif l in ('U','V'):ax=int(l=='V');x=determinant([[*P[i],P[i][ax]**2,1]for i in t])
   elif l=='W':x=determinant([[1,*P[i],P[i][0]**2,P[i][1]**2]for i in t])
   else:x=1
   assert x;vals[j[0][0]]=abs(x)
  def v(t):return math.prod(vals[j]**a for j,a in t)
  for a,ts in ext:assert v(a)==sum(v(t)for t in ts)
  N+=len(ext);print('FLAG PHYSICAL',rec['class'],len(ext),flush=True)
 assert N==11908;print('TOTAL',N)
if __name__=='__main__':
 import sys
 if not __debug__:raise RuntimeError('assertions required')
 audit_packet(json.loads(Path(sys.argv[1]).read_text()))
 actual_flag_control(json.loads(Path(sys.argv[2]).read_text()))
