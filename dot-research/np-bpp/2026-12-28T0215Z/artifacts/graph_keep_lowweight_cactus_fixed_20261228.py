import itertools,json
v=['x0','a0','b0','a1','b1','x1','c0','d0','c1','d1']; names='xabcd'; empties=[f'e{i}' for i in range(5)]
A=[];B=[];selA=[];selB=[]
for i,u in enumerate(v):
 t=v[(i+1)%10]; row=[u,t,empties[i//2]]
 if i%2==0:A.append(row);selA.append(t)
 else:B.append(row);selB.append(t)
C=[[p+'0',p+'1',empties[i]] for i,p in enumerate(names)];rows=A+B+C;labels=v+empties
assert len(set(tuple(sorted(r)) for r in rows))==15 and all(len(set(r))==3 for r in rows)
assert all(sum(t in r for r in P)==1 for t in labels for P in (A,B,C))
assert len(set(selA+selB))==10
forms=[];weights=[1+i%5 for i in range(10)]
for row in rows[:10]:
 m=0;b=1
 for t in row[:2]:m^=1<<names.index(t[0]);b^=int(t[1])
 forms.append((m,b))
groups={m:[i for i,(z,b) in enumerate(forms) if z==m] for m,b in forms};normals=sorted(groups);g=len(normals)
vals={sum(((m&z).bit_count()%2)<<i for i,m in enumerate(normals)):z for z in range(32)}
low=[u for u in vals if 0<u.bit_count()<=2];span={0}
for u in low:span|={v^u for v in list(span)}
assert span==set(vals)
assert max(sum((m>>j)&1 for m in normals) for j in range(5))==4
checks=[h for h in range(1,1<<g) if all((h&v).bit_count()%2==0 for v in vals)]
basis=[];hs={0}
for h in checks:
 if h not in hs:basis.append(h);hs|={z^h for z in list(hs)}
sigs=[sum(((h>>i)&1)<<j for j,h in enumerate(basis)) for i in range(g)];assert len(set(sigs)-{0})==len(basis)
res=[]
for w in ([1]*10,weights):
 cost=[[sum(w[j] for j in groups[m] if forms[j][1]^b) for b in (0,1)] for m in normals]
 y=[int(c[1]<c[0]) for c in cost]
 for h in set(sigs)-{0}:
  inds=[i for i,s in enumerate(sigs) if s==h]
  if sum(y[i] for i in inds)%2:
   i=min(inds,key=lambda i:cost[i][1-y[i]]-cost[i][y[i]]);y[i]^=1
 z=vals[sum(b<<i for i,b in enumerate(y))];p={t:((z>>names.index(t[0]))&1)^int(t[1]) for t in v};p.update({e:0 for e in empties});cnt=[sum(p[t] for t in r) for r in rows];assert sum(p.values())==5 and cnt[10:]==[1]*5
 d=sum(w[i]*(cnt[i]%2==0) for i in range(10));opt=min(sum(w[i]*(((m&t).bit_count()%2)^b) for i,(m,b) in enumerate(forms)) for t in range(32));assert d==opt==sum(cost[i][b] for i,b in enumerate(y));res.append(dict(weights=w,opt=d,phase=z,physical_counts=cnt))
print(json.dumps(dict(rows=rows,baseA=selA,baseB=selB,normals=normals,H=basis,H_signatures=sigs,low_weight_vectors=low,max_column=4,rankV=(len(vals).bit_length()-1),rankL=(len(span).bit_length()-1),result=res),sort_keys=True,separators=(',',':')))
