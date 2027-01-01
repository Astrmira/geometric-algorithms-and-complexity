#!/usr/bin/env python3
import sys,json,time,hashlib,gzip,subprocess
from pathlib import Path
from pysat.solvers import Solver
import central_h3_reduced_rank as G
meta=json.load(open('central-h3-deficit2-global.json'));cases=meta['cases'];assert len(cases)==195 and meta['sym']
P={p:i+1 for i,p in enumerate(G.pts)}
lo=int(sys.argv[1]);hi=min(len(cases),int(sys.argv[2]));n=188461
def restrict(r):
 A,B,Z,M,O=r;Q=[]
 for i in G.E:Q.append((P['W',i] if O>>i&1 else -P['W',i],))
 for i in G.D:
  Q.append((P['W',i] if Z>>i&1 else -P['W',i],));Q.append((P['M',i] if M>>i&1 else -P['M',i],))
 for k,types,occupied in [('S',G.S,A),('V',G.V,B)]:
  for i in types:
   if occupied>>i&1:Q.append((P[k,i],P['W',i]))
   else:Q.extend([(-P[k,i],),(-P['W',i],)])
 return Q
name=f'h3-d2-batch-{lo}-{hi}';q=Path(name+'.restrictions')
with q.open('w') as f:
 print(hi-lo,file=f)
 for i in range(lo,hi):
  Q=restrict(cases[i]);print(i,len(Q),file=f)
  for c in Q:print(*c,0,file=f)
subprocess.run(['./h3_branch_reduce','central-h3-reduced-0-6-light.cnf',str(q),'h3-d2-case-'],check=True)
out=[]
def H(b):return hashlib.sha256(b).hexdigest()
for i in range(lo,hi):
 t=time.time();s=f'h3-d2-case-{i}';u=Path(s+'.units').read_bytes();a=dict(id=i,case=cases[i],restrictions=restrict(cases[i]),units_sha=H(u),units_count=len(u.splitlines()),unit_bytes=len(u))
 if u.splitlines()[-1].startswith(b'0 '):
  a['status']='BCP';print('BCP',i,flush=True)
 else:
  b=Path(s+'.cnf').read_bytes();a['cnf_sha']=H(b);a['cnf_size']=len(b);a['header']=b.splitlines()[0].decode();C=[list(map(int,l.split()[:-1])) for l in b.splitlines()[1:]];assert len(C)==int(a['header'].split()[-1]);del b
  with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as x:
   ans=x.solve();a['stats']=x.accum_stats();a['status']='SAT' if ans else 'UNSAT'
   if ans:Path(s+'.model.json').write_text(json.dumps(x.get_model()))
   else:
    proof=x.get_proof();raw=('\n'.join(proof)+'\n').encode();rup=b''.join(l for l in raw.splitlines(keepends=True) if not l.startswith(b'd'))
    Path(s+'.drat').write_bytes(raw);gz=gzip.compress(rup,compresslevel=9,mtime=0);Path(s+'.rup.gz').write_bytes(gz)
    a.update(proof_records=len(proof),rup_additions=len(rup.splitlines()),drat_sha=H(raw),rup_sha=H(rup),gzip_sha=H(gz),gzip_size=len(gz))
  print(i,a['status'],a.get('stats'),a.get('rup_additions'),time.time()-t,flush=True)
 out.append(a);Path(name+'.json').write_text(json.dumps(out,separators=(',',':')))
