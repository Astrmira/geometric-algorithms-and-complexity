#!/usr/bin/env python3
"""No solver; exact category reconstruction, branch reason/BCP replay and RUP."""
import pathlib,json,hashlib,gzip,subprocess,sys
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};assert len(P)==46
base=pathlib.Path('central-h3-reduced-0-6-light.cnf')
expected='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9'
def H(b):return hashlib.sha256(b).hexdigest()
if not base.exists():
 nv,C,_,_,_=G.generate(False,0,6)
 with base.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
assert H(base.read_bytes())==expected
optional=json.load(open('central-h3-deficit2-optional.json'));categories=set(map(tuple,optional['residualCases']));assert len(categories)==389
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert {swap(r) for r in categories}==categories
cases=sorted(r for r in categories if r<=swap(r));assert len(cases)==195
M=json.load(open('h3-d2-branches-complete.json'));assert len(M)==195
for i,(r,a) in enumerate(zip(cases,M)):assert a['id']==i and tuple(a['case'])==r and a['status'] in ('UNSAT','BCP')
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
lo=int(sys.argv[1]) if len(sys.argv)>1 else 0;hi=int(sys.argv[2]) if len(sys.argv)>2 else 195
assert 0<=lo<hi<=195
q=pathlib.Path(f'replay-d2-{lo}-{hi}.restrictions')
with q.open('w') as f:
 print(hi-lo,file=f)
 for i in range(lo,hi):
  Q=restrict(cases[i]);assert [list(c) for c in Q]==M[i]['restrictions']
  print(i,len(Q),file=f)
  for c in Q:print(*c,0,file=f)
subprocess.run(['./h3_branch_reduce',str(base),str(q),'replay-d2-case-'],check=True)
subprocess.run(['./h3_branch_verify',str(base),str(q),'replay-d2-case-'],check=True)
out=[]
for i in range(lo,hi):
 s=f'replay-d2-case-{i}';a=M[i];u=pathlib.Path(s+'.units').read_bytes();assert H(u)==a['units_sha'] and len(u.splitlines())==a['units_count']
 if a['status']=='BCP':
  assert u.splitlines()[-1].startswith(b'0 ');out.append((i,'BCP'));continue
 assert not u.splitlines()[-1].startswith(b'0 ')
 c=pathlib.Path(s+'.cnf');b=c.read_bytes();assert H(b)==a['cnf_sha'] and len(b)==a['cnf_size']
 gz=pathlib.Path(f'h3-d2-case-{i}.rup.gz').read_bytes();assert H(gz)==a['gzip_sha'] and len(gz)==a['gzip_size']
 raw=gzip.decompress(gz);assert H(raw)==a['rup_sha'] and len(raw.splitlines())==a['rup_additions']
 p=pathlib.Path(s+'.rup');p.write_bytes(raw)
 z=subprocess.run(['./rank_rup_monotone_fast',str(c),str(p)],capture_output=True,text=True,check=True)
 assert 'MONOTONE RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
 print('CASE',i,'PASS',z.stdout.strip(),flush=True);out.append((i,z.stdout.strip()))
pathlib.Path(f'replay-d2-{lo}-{hi}.result.json').write_text(json.dumps(out,separators=(',',':')))
print('COMPLETE BATCH PASS',lo,hi,flush=True)
