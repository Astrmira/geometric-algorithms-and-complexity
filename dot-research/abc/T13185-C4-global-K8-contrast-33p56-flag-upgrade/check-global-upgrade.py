#!/usr/bin/env python3
"""Exact combined global contrast cover. Standard library; no numeric optimizer.
Usage: python3 -B check-supports.py manifest.json [class...]
Stage model.py and the two adaptive dependency files beside the manifest."""
from model import *
import model as model_module
from pathlib import Path
import sys,runpy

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


def check_file(folder,ref):
 assert Path(ref['file']).name==ref['file']
 f=folder/ref['file'];b=f.read_bytes();assert len(b)==ref['bytes'] and hashlib.sha256(b).hexdigest()==ref['sha256']
 return f,b
def audit_class(M,folder,cl,G,Gplus,adaptive):
 code=W0[cl];pairs=order_pairs(code);assert len(pairs)==[119,119,119,119,221,180,180][cl]
 B=log_bounds(G,800)[1];Bplus=log_bounds(Gplus,800)[1]
 bank=[];strong=[];origins=set();weights=0;free_count=0;lower=None
 for ref in M['classes'][str(cl)]:
  f,data=check_file(folder,ref);pkt=json.loads(data);assert pkt['class']==cl and len(pkt['records'])==ref['count']
  for origin,ids,free in pkt['records']:
   assert type(origin)==int and 0<=origin<len(pairs) and origin not in origins;origins.add(origin)
   X,Y=pairs[origin];m,R=rows_for(code,X,Y)
   val,support,_=recover_support(R,m.cap,ids,supplied=free);assert val>B,(cl,origin,str(val))
   bank.append(support)
   if val>Bplus:strong.append(support)
   weights+=len(ids);free_count+=len(free)
   if lower is None or val<lower:lower=val
 assert bank
 used=[]
 for origin,(X,Y) in enumerate(pairs):
  m,R=rows_for(code,X,Y);S=set(R)
  assert any(s<=S for s in bank),('base uncovered order case',cl,origin,X,Y)
  if not any(s<=S for s in strong):
   assert (cl,origin) in adaptive,('strengthened uncovered order case',cl,origin,X,Y)
   used.append((cl,origin))
 print('ORBIT',cl,'pairs',len(pairs),'exact supports',len(bank),'positive rational weights',weights,'free supplied',free_count,'base and strengthened COVERED; adaptive origins',used,'min coarse rational log lower',str(lower),flush=True)
 return len(pairs),len(bank),weights,free_count,lower,used
if __name__=='__main__':
 if not __debug__:raise RuntimeError('assertions required')
 f=Path(sys.argv[1]);M=json.loads(f.read_text());G=F(M['G']);Gplus=F(839,25);assert G==29 and F(M['G_stronger'])==33
 assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
 assert sorted(int(k)for k in M['classes'])==list(range(7))
 b=Path(model_module.__file__).read_bytes();assert hashlib.sha256(b).hexdigest()==M['model_sha256']
 fp,p=check_file(f.parent,{"file":"flag-packet.json","bytes":11371,"sha256":"d7ff75db34a5172eb46d3125c842cc3977b5e7972c19fadbac3396b241be4c42"});fc,_=check_file(f.parent,{"file":"flag-check.py","bytes":7240,"sha256":"98f807c3030db93afe3948bc18cb1805e6143761dd559708823542a80d78c85b"})
 ns=runpy.run_path(str(fc));cl,origin,val=ns['audit_packet'](json.loads(p),Gplus)
 assert (cl,origin)==(0,63) and val>log_bounds(Gplus,800)[1];adaptive={(cl,origin):val}
 sel=list(map(int,sys.argv[2:])) if len(sys.argv)>2 else list(range(7))
 assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
 out=[audit_class(M,f.parent,cl,G,Gplus,adaptive)for cl in sel]
 if sorted(sel)==list(range(7)):
  assert sum(x[0]for x in out)==1057 and [a for x in out for a in x[5]]==[(0,63)]
  print('COMPLETE C4 K8 BASE: g<=',str(G),'EXCLUDED; pairs',sum(x[0]for x in out),'coarse duals',sum(x[1]for x in out),'weights',sum(x[2]for x in out),'min coarse exact log lower',str(min(x[4]for x in out)))
  print('COMPLETE C4 K8 FLAG-STRENGTHENED: g<=',str(Gplus),'EXCLUDED; all 1057 order pairs, one exact adaptive origin (0,63).')
 else:print('PARTIAL ORBITS ONLY',sel)
