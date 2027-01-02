#!/usr/bin/env python3
"""Streaming deterministic reduction + independent direct witness + RUP.
Only compact proofs and expected hashes persist for certified cases."""
import sys,json,time,hashlib,gzip,subprocess,tempfile,shutil
from pathlib import Path
from pysat.solvers import Solver
import central_h3_reduced_rank as G
rows=[tuple(map(int,l.split()[1:])) for l in open('central-h3-deficit4-combined-core-residual.out') if l.startswith('case ')]
assert len(rows)==22533
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(rows)=={swap(r) for r in rows}
cases=sorted(r for r in rows if r<=swap(r) and r[4].bit_count()==1);assert len(cases)==543
res=list(range(len(cases)))
P={p:i+1 for i,p in enumerate(G.pts)}
lo=int(sys.argv[1]);hi=min(len(res),int(sys.argv[2]));ids=res[lo:hi];n=188461
assert lo<hi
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
H=lambda b:hashlib.sha256(b).hexdigest()
name=f'h3-d4m1-stream-{lo}-{hi}';out=[]
for start in range(0,len(ids),10):
 batch=ids[start:start+10]
 with tempfile.TemporaryDirectory(prefix='h3-d4m1-tmp-',dir='.') as tmp:
  root=Path(tmp);q=root/'restrictions';prefix=str(root/'case-')
  with q.open('w') as f:
   print(len(batch),file=f)
   for i in batch:
    Q=restrict(cases[i]);print(i,len(Q),file=f)
    for c in Q:print(*c,0,file=f)
  subprocess.run(['./h3_branch_reduce','central-h3-reduced-0-6-light.cnf',str(q),prefix],check=True)
  z=subprocess.run(['./h3_branch_verify','central-h3-reduced-0-6-light.cnf',str(q),prefix],check=True,capture_output=True,text=True)
  lines=z.stdout.splitlines();assert len(lines)==len(batch)
  for i,line in zip(batch,lines):
   t=time.time();s=prefix+str(i);u=Path(s+'.units').read_bytes()
   a=dict(id=i,case=cases[i],restrictions=restrict(cases[i]),units_sha=H(u),units_count=len(u.splitlines()),unit_bytes=len(u),reason_verifier=line)
   if u.splitlines()[-1].startswith(b'0 '):
    assert line.startswith(f'BCP VERIFIED {i} ');a['status']='BCP';print('BCP',i,flush=True)
   else:
    assert line.startswith(f'REDUCTION VERIFIED {i} ')
    b=Path(s+'.cnf').read_bytes();a['cnf_sha']=H(b);a['cnf_size']=len(b);a['header']=b.splitlines()[0].decode()
    C=[list(map(int,l.split()[:-1])) for l in b.splitlines()[1:]];assert len(C)==int(a['header'].split()[-1]);del b
    with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as x:
     x.conf_budget(100000);ans=x.solve_limited();a['stats']=x.accum_stats();a['status']='UNKNOWN' if ans is None else ('SAT' if ans else 'UNSAT')
     if ans:Path(f'h3-d4m1-case-{i}.model.json').write_text(json.dumps(x.get_model()))
     elif ans is False:
      proof=x.get_proof();raw=('\n'.join(proof)+'\n').encode();rup=b''.join(l for l in raw.splitlines(keepends=True) if not l.startswith(b'd'))
      Path(s+'.drat').write_bytes(raw)
      z=subprocess.run(['./rank_rup_monotone_fast',s+'.cnf',s+'.drat'],check=True,capture_output=True,text=True)
      assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout;a['rup_verifier']=z.stdout.strip()
      rg=gzip.compress(rup,compresslevel=9,mtime=0);dg=gzip.compress(raw,compresslevel=9,mtime=0)
      Path(f'h3-d4m1-case-{i}.rup.gz').write_bytes(rg);Path(f'h3-d4m1-case-{i}.drat.gz').write_bytes(dg)
      a.update(proof_records=len(proof),rup_additions=len(rup.splitlines()),drat_sha=H(raw),rup_sha=H(rup),gzip_sha=H(rg),gzip_size=len(rg),drat_gzip_sha=H(dg),drat_gzip_size=len(dg))
    if a['status'] in ('SAT','UNKNOWN'):
     shutil.copyfile(s+'.cnf',f'h3-d4m1-case-{i}.cnf');shutil.copyfile(s+'.units',f'h3-d4m1-case-{i}.units')
    print(i,a['status'],a.get('stats'),a.get('rup_verifier'),time.time()-t,flush=True)
   out.append(a);Path(name+'.json').write_text(json.dumps(out,separators=(',',':')))
print('BATCH COMPLETE',lo,hi,len(out),flush=True)
