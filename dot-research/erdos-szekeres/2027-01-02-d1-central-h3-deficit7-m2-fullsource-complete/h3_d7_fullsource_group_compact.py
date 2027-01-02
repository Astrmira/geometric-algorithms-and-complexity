#!/usr/bin/env python3
"""Compact original-index certificate for exact finite category unions.
Build mode trims existing fully verified proof; check mode uses only original
clause reasons, independently reconstructed untrimmed selector clauses, exact
simplification, and original watched RUP. No discovery solving."""
import collections,gzip,hashlib,json,pathlib,subprocess,sys,tempfile,time
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};H=lambda b:hashlib.sha256(b).hexdigest()
base=pathlib.Path('central-h3-reduced-0-6-light.cnf');raw=base.read_bytes();assert H(raw)=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9';C=[tuple(map(int,l.split()[:-1])) for l in raw.splitlines()[1:]];N=len(C);nv=188461;del raw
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
mode=sys.argv[1];d=7;m=int(sys.argv[2]);lo=int(sys.argv[3]);hi=int(sys.argv[4]);assert m==2 and mode in ('build','check');name=f'h3-d7m{m}-fullsource-jointgroup-32'
front=pathlib.Path('central-h3-deficit7-m2-final.out');raw=front.read_bytes();assert H(raw)=='5eda3f7926d687fb17e2446b02c35e1f760496aba4771dbb65f654c7378ab54c';rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ')];assert len(rows)==66006;rows=[r for r in rows if r[4].bit_count()==m and max(r[0].bit_count(),r[1].bit_count())==10]
assert len(rows)==854 and len(set(rows))==len(rows) and set(rows)=={swap(r) for r in rows}
cases=sorted(r for r in rows if r[0].bit_count()==10);assert len(cases)==427;Q=[set(restrict(r)) for r in cases];cat=json.load(open(name+'-catalogue.json'));groups=cat['groups'];assert cat['frontier_sha']==H(raw) and cat['mirrors']==len(cases) and sorted(i for g in groups for i in g)==list(range(len(cases)))
assert 0<=lo<hi<=len(groups)
for i in range(lo,hi):
 t=time.time();ids=groups[i];common=sorted(set.intersection(*(Q[j] for j in ids)));M=json.load(open(f'{name}-{i}.json'));assert M['id']==i and M['cases']==ids and M['common']==[list(c) for c in common] and M['status'] in ('UNSAT','BCP')
 C.extend(common);NC=len(C);sel=list(range(nv+1,nv+len(ids)+1))
 # All untrimmed selector clauses. Their original index space is separate
 # from C+common (which contains only original variables).
 F=[tuple(sel)]+[(-w,)+c for j,w in zip(ids,sel) for c in sorted(Q[j])]
 f=pathlib.Path(f'{name}-{i}.compact.json')
 def row(k,j):
  if k==0:assert 0<=j<NC;return C[j]
  assert k==1 and 0<=j<len(F);return F[j]
 with tempfile.TemporaryDirectory(prefix='h3-group-compact-',dir='.') as tmp:
  r=pathlib.Path(tmp);stem=str(r/'case-')+str(i)
  if mode=='build' and not f.exists():
   w=r/'restrict';w.write_text('1\n%d %d\n'%(i,len(common))+''.join(' '.join(map(str,c))+' 0\n' for c in common))
   subprocess.run(['./h3_branch_reduce',str(base),str(w),str(r/'case-')],check=True,capture_output=True,text=True)
   z=subprocess.run(['./h3_branch_verify',str(base),str(w),str(r/'case-')],check=True,capture_output=True,text=True);assert z.stdout.strip()==M['reason_verifier']
   data=pathlib.Path(stem+'.units').read_bytes();assert H(data)==M['units_sha'] and len(data)==M['unit_bytes'] and len(data.splitlines())==M['units_count']
   U=set();reason={};seq=[];conf=None
   for l in data.splitlines():
    x,j=map(int,l.split());assert 0<=j<NC
    if not x:assert all(-y in U for y in C[j]);conf=j;break
    assert x not in U and -x not in U and x in C[j] and all(y==x or -y in U for y in C[j]);U.add(x);reason[x]=j;seq.append(x)
   todo=[];R=[]
   if conf is not None:
    assert M['status']=='BCP';R=[(0,conf,())];todo.extend(-x for x in C[conf]);proof='0\n'
   else:
    assert M['status']=='UNSAT';raw=pathlib.Path(stem+'.cnf').read_bytes();assert H(raw)==M['reduced_sha'] and len(raw)==M['reduced_size'];head,rest=raw.split(b'\n',1);nc=int(head.split()[-1]);S=[];sids=[]
    for j,c in enumerate(F):
     if any(x in U for x in c):continue
     S.append(tuple(x for x in c if -x not in U));sids.append(j)
    assert len(S)==M['selector_rows'] and len(ids)==M['selector_vars']
    q=pathlib.Path(stem+'.group.cnf');out=f'p cnf {nv+len(sel)} {nc+len(S)}\n'.encode()+rest+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in S);assert H(out)==M['group_sha'] and len(out)==M['group_size'];q.write_bytes(out);del raw,rest,out
    gz=pathlib.Path(f'{name}-{i}.rup.gz').read_bytes();assert H(gz)==M['gzip_sha'];p=gzip.decompress(gz);assert H(p)==M['rup_sha'];f0=pathlib.Path(stem+'.rup');f0.write_bytes(p)
    subprocess.run(['./rank_rup_backwards_extract',str(q),str(f0),stem+'.coreids',stem+'.core.rup'],check=True,capture_output=True,text=True)
    used=set(map(int,open(stem+'.coreids')));proof=pathlib.Path(stem+'.core.rup').read_text();nr=0
    for j,c in enumerate(C):
     if any(x in U for x in c):continue
     if nr in used:R.append((0,j,tuple(x for x in c if -x not in U)));todo.extend(-x for x in c if -x in U)
     nr+=1
    assert nr==nc
    for j,z in zip(sids,S):
     if nr in used:R.append((1,j,z));todo.extend(-x for x in F[j] if -x in U)
     nr+=1
    assert len(R)==len(used)
   seen=set()
   while todo:
    x=todo.pop()
    if x in seen:continue
    seen.add(x);j=reason[x];todo.extend(-y for y in C[j] if y!=x)
   trace=[(x,reason[x]) for x in seq if x in seen]
   a=dict(id=i,cases=ids,common=common,trace=trace,rows=R,rup=proof)
   f.write_text(json.dumps(a,separators=(',',':')))
  a=json.load(open(f));assert a['id']==i and a['cases']==ids and a['common']==[list(c) for c in common]
  A=set()
  for x,j in a['trace']:
   c=row(0,j);assert x not in A and -x not in A and x in c and all(y==x or -y in A for y in c);A.add(x)
  R=[]
  for k,j,z in a['rows']:
   c=row(k,j);assert not any(x in A for x in c) and [x for x in c if -x not in A]==z;R.append(z)
  p=r/'compact.cnf';p.write_text(f'p cnf {nv+len(sel)} {len(R)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in R));q=r/'core.rup';q.write_text(a['rup']);z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout
  print('COMPACT PASS',i,len(ids),'units',len(A),'rows',len(R),'adds',len(a['rup'].splitlines()),'bytes',f.stat().st_size,'sec',round(time.time()-t,2),flush=True)
 del C[N:]
