#!/usr/bin/env python3
"""Exact m0 case coverage and compact original-clause proof replay; optional full branch reconstruction."""
import pathlib,json,hashlib,subprocess,tempfile,sys,gzip
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
H=lambda b:hashlib.sha256(b).hexdigest()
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
front=pathlib.Path('central-h3-deficit4-combined-core-residual.out')
assert H(front.read_bytes())=='0855465eecce9631eb18741cc68aa5c56e97361accf13c9ba1168673d596ff27'
rows=[tuple(map(int,l.split()[1:])) for l in front.read_text().splitlines() if l.startswith('case ')];assert len(rows)==22533
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(rows)=={swap(r) for r in rows};cases=sorted(r for r in rows if r<=swap(r) and r[4].bit_count()==0);assert len(cases)==18
base=pathlib.Path('central-h3-reduced-0-6-light.cnf')
if not base.exists():
 nv,C,_,_,_=G.generate(False,0,6)
 with base.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
raw=base.read_bytes();assert H(raw)=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9'
C=[tuple(map(int,l.split()[:-1])) for l in raw.splitlines()[1:]];N=len(C);del raw
cores=json.load(open('h3-d4-m0-cores.json'));cover=set();uN=cN=rN=0;fU=fR=0
norm=lambda c:tuple(sorted(c))
for a in cores:
 i=a['id'];r0=cases[i];assert list(r0)==a['case'] and a['status'] in ('UNSAT','BCP')
 Q=restrict(r0);assert [list(c) for c in Q]==a['restrictions']
 idx=a['qids'];assert idx==sorted(set(idx)) and [list(Q[j]) for j in idx]==a['qcore'];active=set(idx)
 def row(j):
  assert 0<=j<N+len(Q)
  if j<N:return C[j]
  assert j-N in active;return Q[j-N]
 A=set()
 for x,j in a['trace']:
  c=row(j);assert x and x not in A and -x not in A and x in c and all(y==x or -y in A for y in c);A.add(x);uN+=1
 R=[]
 for nr,j,c0 in a['rows']:
  c=row(j);assert not any(x in A for x in c) and [x for x in c if -x not in A]==c0
  R.append(c0);cN+=1
 with tempfile.TemporaryDirectory(prefix='h3-d4m0-replay-',dir='.') as tmp:
  rr=pathlib.Path(tmp);p=rr/'compact.cnf';q=rr/'compact.rup'
  p.write_text('p cnf 188461 %d\n'%len(R)+''.join(' '.join(map(str,c))+' 0\n' for c in R))
  q.write_text(a['core_rup']);rN+=len(a['core_rup'].splitlines())
  z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
  if '--full' in sys.argv:
   f=rr/'restrictions';f.write_text('1\n%d %d\n'%(i,len(Q))+''.join(' '.join(map(str,c))+' 0\n' for c in Q));prefix=str(rr/'case-');stem=prefix+str(i)
   subprocess.run(['./h3_branch_reduce',str(base),str(f),prefix],check=True,capture_output=True,text=True)
   z=subprocess.run(['./h3_branch_verify',str(base),str(f),prefix],check=True,capture_output=True,text=True);assert z.stdout.strip()==a['reason_verifier']
   raw=pathlib.Path(stem+'.units').read_bytes();assert H(raw)==a['units_sha'] and len(raw)==a['unit_bytes'] and len(raw.splitlines())==a['unit_count'];fU+=a['unit_count']
   if a['status']=='BCP':assert raw.splitlines()[-1].startswith(b'0 ')
   else:
    raw=pathlib.Path(stem+'.cnf').read_bytes();assert H(raw)==a['cnf_sha'] and len(raw)==a['cnf_size']
    gz=pathlib.Path(f'h3-d4m0-case-{i}.rup.gz').read_bytes();assert H(gz)==a['gzip_sha']
    raw=gzip.decompress(gz);assert H(raw)==a['rup_sha'] and len(raw.splitlines())==a['rup_additions'];fR+=a['rup_additions']
    p=pathlib.Path(stem+'.rup');p.write_bytes(raw)
    z=subprocess.run(['./rank_rup_monotone_fast',stem+'.cnf',str(p)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
 need=set(map(norm,a['qcore']))
 for j,r in enumerate(cases):
  if need<=set(map(norm,restrict(r))) or need<=set(map(norm,restrict(swap(r)))):cover.add(j)
 print('PASS',i,'compact coverage',len(cover),flush=True)
assert cover==set(range(18))
report=dict(cases=18,raw_cases=36,selected_cores=len(cores),covered=len(cover),compact_units=uN,compact_rows=cN,compact_additions=rN,full_reason_units=fU,full_rup_additions=fR)
pathlib.Path('h3-d4-m0-forward-result.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
