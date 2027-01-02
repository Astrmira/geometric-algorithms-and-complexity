#!/usr/bin/env python3
"""Exact necessary base for a fixed actual middle count using complete partial-M orientation palette."""
import pathlib,json,hashlib,itertools,sys,collections
from pysat.card import CardEnc,EncType
import central_h3_reduced_rank as G
H=lambda b:hashlib.sha256(b).hexdigest();m=int(sys.argv[1]);outer=int(sys.argv[2]) if len(sys.argv)>2 else 2;assert 1<=m<=6 and 0<=outer<=6
nv,C,groups,names,P=G.generate(False,0,6);N=len(C);assert nv==188461 and N==1042762
orig=f'p cnf {nv} {N}\n'.encode()+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in C);assert H(orig)=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9';del orig
V={tuple(k):i for i,k in names.items() if k[0]!='and'};M=[('M',i) for i in G.D];W=[('W',i) for i in G.E];enc=CardEnc.equals(lits=[P[i] for i in W],bound=outer,top_id=nv,encoding=EncType.seqcounter);C.extend(tuple(sorted(c)) for c in enc.clauses);nv=enc.nv
mp={15:7,7:5,5:4,3:2,1:1,0:0};I={t:i for i,t in enumerate(itertools.combinations(range(m),3))};patterns=[q for q in json.load(open('partial-middle-pattern-catalogue.json')) if len(q['order'])==m];assert len(patterns)=={1:6,2:16,3:32,4:44,5:40,6:20}[m]
S=list(range(nv+1,nv+len(patterns)+1));nv+=len(patterns);C.append(tuple(S));stats=collections.Counter()
for q,s in zip(patterns,S):
 L=[('M',mp[t]) for t in q['order']];sg=q['mask'];u={};c={}
 for p in M:C.append((-s,P[p] if p in L else -P[p]));stats['presence']+=1
 p0,p1=('M',2),('M',4)
 if p0 in L and p1 in L:
  z=V['B_order',p0,p1];C.append((-s,z if L.index(p0)<L.index(p1) else -z));stats['order']+=1
 for i,j,k in itertools.combinations(range(m),3):
  a,b,d=L[i],L[j],L[k];t=tuple(sorted((a,b,d)));v=V['sign',t];v*=(-1 if (int(a>b)+int(a>d)+int(b>d))%2 else 1);v*=1 if sg>>I[i,j,k]&1 else -1;C.append((-s,v));stats['sign']+=1
 for j in range(m-1,-1,-1):
  for i in range(j):
   u[i,j]=max([1]+[u[j,k]+1 for k in range(j+1,m) if sg>>I[i,j,k]&1]);c[i,j]=max([1]+[c[j,k]+1 for k in range(j+1,m) if not(sg>>I[i,j,k]&1)]);assert u[i,j]<=2 and c[i,j]<=2
   a,b=L[i],L[j];r=[V['rank',a,b,z] for z in range(9) if (G.T[a[1]]&~G.T[b[1]])>>z&1 and z//3+1>=u[i,j] and z%3+1>=c[i,j]];assert r;C.append(tuple([-s]+r));stats['local_rank_lower']+=1
stem=f'central-h3-middle{m}-outer{outer}-partial';p=pathlib.Path(stem+'.cnf');raw=f'p cnf {nv} {len(C)}\n'.encode()+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in C)
if p.exists():assert p.read_bytes()==raw
else:p.write_bytes(raw)
meta=dict(middle=m,outer=outer,vars=nv,clauses=len(C),base_sha=H(raw),stats=dict(stats),pattern_selectors=S);pathlib.Path(stem+'.json').write_text(json.dumps(meta,indent=2));print(meta,flush=True)
