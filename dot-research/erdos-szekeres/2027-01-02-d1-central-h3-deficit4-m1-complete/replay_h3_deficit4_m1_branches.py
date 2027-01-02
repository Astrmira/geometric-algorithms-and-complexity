#!/usr/bin/env python3
"""No discovery solver: reconstruct fixed physical occupancy categories,
deterministic unit reasons and full additions-only RUP branch certificates."""
import pathlib,json,hashlib,gzip,subprocess,sys,tempfile
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};assert len(P)==46
base=pathlib.Path('central-h3-reduced-0-6-light.cnf')
H=lambda b:hashlib.sha256(b).hexdigest()
expected='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9'
if not base.exists():
 nv,C,_,_,_=G.generate(False,0,6)
 with base.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
assert H(base.read_bytes())==expected
front=pathlib.Path('central-h3-deficit4-combined-core-residual.out')
assert H(front.read_bytes())=='0855465eecce9631eb18741cc68aa5c56e97361accf13c9ba1168673d596ff27'
rows=[tuple(map(int,l.split()[1:])) for l in front.read_text().splitlines() if l.startswith('case ')]
assert len(rows)==22533
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(rows)=={swap(r) for r in rows}
cases=sorted(r for r in rows if r<=swap(r) and r[4].bit_count()==1);assert len(cases)==543
M=json.load(open('h3-d4m1-branches-complete.json'));assert len(M)==543
for i,a in enumerate(M):assert i==a['id'] and list(cases[i])==a['case'] and a['status'] in ('UNSAT','BCP')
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
lo=int(sys.argv[1]) if len(sys.argv)>1 else 0;hi=int(sys.argv[2]) if len(sys.argv)>2 else 543
assert 0<=lo<hi<=543
out=[]
for start in range(lo,hi,10):
 rows=M[start:min(start+10,hi)]
 with tempfile.TemporaryDirectory(prefix='h3-d4m1-replay-',dir='.') as tmp:
  r=pathlib.Path(tmp);q=r/'restrictions';prefix=str(r/'case-')
  with q.open('w') as f:
   print(len(rows),file=f)
   for a in rows:
    i=a['id'];Q=restrict(cases[i]);assert [list(c) for c in Q]==a['restrictions']
    print(i,len(Q),file=f)
    for c in Q:print(*c,0,file=f)
  subprocess.run(['./h3_branch_reduce',str(base),str(q),prefix],check=True)
  z=subprocess.run(['./h3_branch_verify',str(base),str(q),prefix],check=True,capture_output=True,text=True)
  lines=z.stdout.splitlines();assert len(lines)==len(rows)
  for a,line in zip(rows,lines):
   i=a['id'];s=prefix+str(i);u=pathlib.Path(s+'.units').read_bytes()
   assert H(u)==a['units_sha'] and len(u)==a['unit_bytes'] and len(u.splitlines())==a['units_count'] and line==a['reason_verifier']
   if a['status']=='BCP':
    assert u.splitlines()[-1].startswith(b'0 ');out.append((i,'BCP'));continue
   assert not u.splitlines()[-1].startswith(b'0 ')
   c=pathlib.Path(s+'.cnf');b=c.read_bytes();assert H(b)==a['cnf_sha'] and len(b)==a['cnf_size']
   gz=pathlib.Path(f'h3-d4m1-case-{i}.rup.gz').read_bytes();assert H(gz)==a['gzip_sha'] and len(gz)==a['gzip_size']
   raw=gzip.decompress(gz);assert H(raw)==a['rup_sha'] and len(raw.splitlines())==a['rup_additions']
   p=pathlib.Path(s+'.rup');p.write_bytes(raw)
   z=subprocess.run(['./rank_rup_monotone_fast',str(c),str(p)],capture_output=True,text=True,check=True)
   assert 'MONOTONE RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
   print('CASE',i,'PASS',z.stdout.strip(),flush=True);out.append((i,z.stdout.strip()))
 pathlib.Path(f'replay-d4m1-{lo}-{hi}.result.json').write_text(json.dumps(out,separators=(',',':')))
print('COMPLETE BATCH PASS',lo,hi,len(out),flush=True)
