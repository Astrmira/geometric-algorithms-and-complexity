#!/usr/bin/env python3
import pathlib,json,hashlib
import central_h3_optional_rank as L
cases=[tuple(map(int,l.split()[1:])) for l in open('central-h3-deficit2-strong.out') if l.startswith('case ')]
assert len(cases)==710 and len(set(cases))==710
M=json.load(open('central-h3-deficit2-optional.json'));assert list(map(tuple,M['cases']))==cases
r=M['residualIds'];assert len(set(r))==len(r)==389 and list(map(tuple,M['residualCases']))==[cases[i] for i in r]
nv,C,_,_,P=L.generate(True,0,2);sel=[]
for A,B,Z,MM,O in cases:
 assert A&~sum(1<<i for i in L.S)==0 and B&~sum(1<<i for i in L.V)==0
 assert Z&~(A&B&sum(1<<i for i in L.D))==0 and MM&~sum(1<<i for i in L.D)==0 and not(Z&MM)
 assert O&~sum(1<<i for i in L.E)==0
 assert 20-A.bit_count()-B.bit_count()+Z.bit_count()==2
 assert MM.bit_count()+O.bit_count()==3 and 1<=MM.bit_count()<=3 and O.bit_count()<=2
 nv+=1;sel.append(nv);mask=[]
 for p in L.pts:
  k,i=p
  y=(O>>i&1) if k=='W' else (Z>>i&1) if k=='I' else (MM>>i&1) if k=='M' else ((A if k=='S' else B)>>i&1 and not(Z>>i&1))
  mask.append(bool(y));C.append((-nv,P[p] if y else -P[p]))
 assert sum(mask)==21
C.append(tuple(sel));C.extend((-sel[j],) for j in r)
assert (nv,len(C))==(M['vars'],M['clauses'])
root=pathlib.Path('replay-h3-deficit2');root.mkdir(exist_ok=True)
p=root/'optional.cnf'
with p.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
h=hashlib.sha256(p.read_bytes()).hexdigest();assert h==M['sha'];print('CNF MATCH',nv,len(C),h,'RESIDUAL',len(r),flush=True)
