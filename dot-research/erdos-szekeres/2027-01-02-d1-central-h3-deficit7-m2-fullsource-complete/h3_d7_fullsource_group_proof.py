#!/usr/bin/env python3
"""Finite exact category unions. All groups have an explicit deterministic
cover and fresh selector clauses. Discovery Glucose is never the verifier."""
import collections,gzip,hashlib,json,pathlib,subprocess,sys,tempfile,time
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
H=lambda b:hashlib.sha256(b).hexdigest()
base=pathlib.Path('central-h3-reduced-0-6-light.cnf')
assert H(base.read_bytes())=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9'
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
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
mode=sys.argv[1];d=7;m=int(sys.argv[2]);limit=int(sys.argv[3]);assert m==2 and limit>0
front=pathlib.Path('central-h3-deficit7-m2-final.out')
raw=front.read_bytes();rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ')]
assert H(raw)=='5eda3f7926d687fb17e2446b02c35e1f760496aba4771dbb65f654c7378ab54c' and len(rows)==66006
rows=[r for r in rows if r[4].bit_count()==m and max(r[0].bit_count(),r[1].bit_count())==10]
assert rows and len(set(rows))==len(rows) and set(rows)=={swap(r) for r in rows}
assert all(r[3].bit_count()==8-m and r[4].bit_count()==m and 20-r[0].bit_count()-r[1].bit_count()+r[2].bit_count()==d for r in rows)
cases=sorted(r for r in rows if r[0].bit_count()==10);assert len(cases)==427 and 2*len(cases)==len(rows);Q=[set(restrict(r)) for r in cases]
# Partition fixed (Z,M,O), then balanced branching of source/sink occupancy bits.
# For any actual remaining stock, its canonical orbit representative is in
# exactly one group. Mirror equivalence established before this program.
D=collections.defaultdict(list)
for i,r in enumerate(cases):D[0].append(i)
def partition(ids):
 if len(ids)<=limit:return [ids]
 choices=[]
 for c in (4,3,2,0,1):
  for bit in range(20):
   yes=[i for i in ids if cases[i][c]>>bit&1];no=[i for i in ids if not(cases[i][c]>>bit&1)]
   if yes and no:choices.append((abs(len(yes)-len(no)),(4,3,2,0,1).index(c),bit,yes,no))
 assert choices
 _,_,_,yes,no=min(choices)
 return partition(no)+partition(yes)
groups=[v for k in sorted(D) for v in partition(D[k])]
assert sorted(i for v in groups for i in v)==list(range(len(cases)))
name=f'h3-d7m{m}-fullsource-jointgroup-{limit}'
idx=pathlib.Path(name+'-catalogue.json')
cat=dict(frontier_sha=H(raw),raw=len(rows),mirrors=len(cases),groups=groups)
if idx.exists():assert json.loads(idx.read_text())==cat
else:
 assert mode!='replay';idx.write_text(json.dumps(cat,separators=(',',':')))
print('GROUPS',d,m,len(rows),len(cases),len(groups),collections.Counter(map(len,groups)),flush=True)
if mode=='catalogue':sys.exit()
lo=int(sys.argv[4]);hi=min(len(groups),int(sys.argv[5]));assert 0<=lo<hi
if mode=='discover':from pysat.solvers import Solver
for i in range(lo,hi):
 ids=groups[i];common=sorted(set.intersection(*(Q[j] for j in ids)))
 fmeta=pathlib.Path(f'{name}-{i}.json');fproof=pathlib.Path(f'{name}-{i}.rup.gz')
 if mode=='discover' and fmeta.exists() and json.loads(fmeta.read_text())['status'] in ('UNSAT','BCP'):continue
 a=dict(id=i,cases=ids,common=common)
 t=time.time()
 with tempfile.TemporaryDirectory(prefix='h3-group-temp-',dir='.') as tmp:
  r=pathlib.Path(tmp);q=r/'restrict';stem=str(r/'case-')+str(i)
  q.write_text('1\n%d %d\n'%(i,len(common))+''.join(' '.join(map(str,c))+' 0\n' for c in common))
  subprocess.run(['./h3_branch_reduce',str(base),str(q),str(r/'case-')],check=True,capture_output=True,text=True)
  z=subprocess.run(['./h3_branch_verify',str(base),str(q),str(r/'case-')],check=True,capture_output=True,text=True)
  a['reason_verifier']=z.stdout.strip();data=pathlib.Path(stem+'.units').read_bytes();a.update(units_sha=H(data),units_count=len(data.splitlines()),unit_bytes=len(data))
  U=set();conf=False
  for line in data.splitlines():
   l,j=map(int,line.split());assert not conf
   if not l:conf=True
   else:assert l not in U and -l not in U;U.add(l)
  if conf:
   a['status']='BCP';assert a['reason_verifier'].startswith('BCP VERIFIED')
  else:
   assert a['reason_verifier'].startswith('REDUCTION VERIFIED')
   raw=pathlib.Path(stem+'.cnf').read_bytes();a.update(reduced_sha=H(raw),reduced_size=len(raw));head,rest=raw.split(b'\n',1);_,_,nv,nc=head.split();nv=int(nv);nc=int(nc);assert nv==188461
   # At least one category; each selected category gives every one of its
   # exact original mask clauses, simplified only with verified common units.
   F=[];s=list(range(nv+1,nv+len(ids)+1));F.append(s)
   for j,w in zip(ids,s):
    for c in sorted(Q[j]):
     if any(x in U for x in c):continue
     F.append([-w]+[x for x in c if -x not in U])
   a['selector_rows']=len(F);a['selector_vars']=len(s)
   out=(f'p cnf {nv+len(s)} {nc+len(F)}\n'.encode()+rest+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in F));p=pathlib.Path(stem+'.group.cnf');p.write_bytes(out)
   a.update(group_sha=H(out),group_size=len(out));del out,raw,rest
   if mode=='replay':
    old=json.loads(fmeta.read_text());assert old['status']=='UNSAT' and all(old[k]==v or (k=='common' and old[k]==[list(c) for c in v]) for k,v in a.items());gz=fproof.read_bytes();assert H(gz)==old['gzip_sha'];proof=gzip.decompress(gz);assert H(proof)==old['rup_sha'];assert len(proof.splitlines())==old['rup_additions']
   else:
    C=[list(map(int,l.split()[:-1])) for l in p.read_bytes().splitlines()[1:]];assert len(C)==nc+len(F)
    with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as solver:
     solver.conf_budget(25000);ans=solver.solve_limited();a['status']='UNKNOWN' if ans is None else ('SAT' if ans else 'UNSAT');a['stats']=solver.accum_stats()
     if ans is False:
      drat=('\n'.join(solver.get_proof())+'\n').encode();proof=b''.join(l for l in drat.splitlines(keepends=True) if not l.startswith(b'd'));gz=gzip.compress(proof,compresslevel=9,mtime=0);dg=gzip.compress(drat,compresslevel=9,mtime=0)
      a.update(rup_sha=H(proof),rup_additions=len(proof.splitlines()),gzip_sha=H(gz),gzip_size=len(gz),drat_gzip_sha=H(dg),drat_gzip_size=len(dg));fproof.write_bytes(gz);pathlib.Path(f'{name}-{i}.drat.gz').write_bytes(dg)
     else:
      if ans:pathlib.Path(f'{name}-{i}.model.json').write_text(json.dumps(solver.get_model()))
      fmeta.write_text(json.dumps(a,separators=(',',':')));print('UNRESOLVED',i,len(ids),a['status'],a['stats'],flush=True);continue
    del C
   q=pathlib.Path(stem+'.rup');q.write_bytes(proof);z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout;a['rup_verifier']=z.stdout.strip()
  if mode=='replay':
   old=json.loads(fmeta.read_text());assert all(old[k]==v or (k=='common' and old[k]==[list(c) for c in v]) for k,v in a.items())
  else:fmeta.write_text(json.dumps(a,separators=(',',':')))
  print('PASS',i,len(ids),a.get('status','UNSAT'),a.get('rup_verifier'),round(time.time()-t,2),flush=True)
