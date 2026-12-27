#!/usr/bin/env python3
"""One fixed actual 000 source backfill; no search/tune/trim.
Usage: python script.py CONTRACTION_DATA_JSON ALIAS_BACKFILL_JSON QUOTIENT_MAP_JSON RAW_JSON
"""
import json,sys,collections,hashlib
data=json.load(open(sys.argv[1]));alias=json.load(open(sys.argv[2]))
mb=open(sys.argv[3],'rb').read();rb=open(sys.argv[4],'rb').read()
assert hashlib.sha256(mb).hexdigest()==data['map_sha256']==alias['map_sha256']
assert hashlib.sha256(rb).hexdigest()=="245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e"
mp=json.loads(mb);raw=json.loads(rb)['rows'];R=mp['quotient_rows'];V=mp['material_types'];T=mp['row_types']
chart=data['source_chart']
assert chart['X']==[67,69,177]
roots={int(r):0 for r in data['components']}
failed=[]
for c in chart['clauses']:
 eligible=sorted(h for h,m in zip(c['heads'],c['mixed']) if (roots[m['q'][0]]^m['q'][1])==0)
 chosen=eligible[0] if eligible else None
 if chosen is None:failed+=c['head_physical']
 for h,m in zip(c['heads'],c['mixed']):
  q=roots[m['q'][0]]^m['q'][1];hb=int(h==chosen);ell=1-hb-q
  assert ell in (0,1);roots[h]=hb;roots[m['slack']]=ell
assert sorted(failed)==[429,600,1280]
a=[-1]*480
for v,b in data['pins']:a[v]=b
for r,vs in data['components'].items():
 for v,s in vs:
  assert a[v]==-1;a[v]=roots[int(r)]^s
assert -1 not in a
x=[-1]*1680
for i,vs in enumerate(alias['alias_members']):
 for v in vs:
  assert x[v]==-1;x[v]=a[i]
for record in alias['pair_backfill']:
 p,q=record['pair'];assert x[p]==x[q]==-1
 x[p]=1-a[record['owner_alias']];x[q]=0
assert -1 not in x
ids=[i for i,b in enumerate(x) if b]
q=[sum(x[v] for v in row) for row in R]
X=[x[v] for v in V];Q=[sum(X[v] for v in row) for row in raw]
assert [i for i,z in enumerate(q) if z!=1]==sorted(failed)
assert all(Q[i]==q[T[i]] for i in range(len(Q)))
h=collections.Counter(q);H=collections.Counter(Q)
assert sum(x)==559 and h=={0:3,1:1677}
assert sum(X)==13416 and H=={0:72,1:40248}
print(json.dumps(dict(quotient_W=sum(x),quotient_B=len(q)-h[1],quotient_D=h[0]+h[2],quotient_hist=dict(h),physical_W=sum(X),physical_B=len(Q)-H[1],physical_D=H[0]+H[2],physical_hist=dict(H),physical_bitword_sha256=hashlib.sha256(bytes(X)).hexdigest(),quotient_selected_sha256=hashlib.sha256(json.dumps(ids,separators=(',',':')).encode()).hexdigest(),bad_quotient_rows=sorted(failed),selected_quotient_ids=ids),sort_keys=True))
