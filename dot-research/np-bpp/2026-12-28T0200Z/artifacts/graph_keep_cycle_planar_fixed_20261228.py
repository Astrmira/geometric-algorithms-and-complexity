import itertools,json
v=['xp','yp','zp','wp','xm','zm','ym','wm']; e=['ex','ey','ez','ew'];
A=[];B=[];baseA=[];baseB=[]
for i,u in enumerate(v):
 t=v[(i+1)%8]; R=(u,t,e[i//2]);
 if i%2==0:A.append(R);baseA.append(t)
 else:B.append(R);baseB.append(t)
C=[(x+'p',x+'m','e'+x) for x in 'xyzw'];rows=A+B+C;labels=v+e
assert len(set(tuple(sorted(R)) for R in rows))==12 and all(len(set(R))==3 for R in rows)
assert all(sum(t in R for R in P)==1 for t in labels for P in (A,B,C))
assert len(set(baseA+baseB))==8
edges=[(u,v[(i+1)%8]) for i,u in enumerate(v)]; profiles=[]
for bits in itertools.product((0,1),repeat=4):
 z=dict(zip('xyzw',bits)); p={t:(z[t[0]] if t[1]=='p' else 1-z[t[0]]) for t in v};p.update({t:0 for t in e});cnt=[sum(p[t] for t in R) for R in rows]; assert sum(p.values())==4 and cnt[8:]==[1]*4
 d=sum(abs(x-1) for x in cnt);d2=sum(p[u]==p[t] for u,t in edges); assert d==d2
 weights=[1+i%3 for i in range(8)];wd=sum(weights[i]*int(p[u]==p[t]) for i,(u,t) in enumerate(edges))
 # row weights map edge order to A rows then B rows
 wr=weights[::2]+weights[1::2]; assert wd==sum(w*abs(x-1) for w,x in zip(wr,cnt[:8]))
 profiles.append(dict(bits=bits,counts=cnt,absdef=d,weighted=wd))
exact=[]
for bits in itertools.product((0,1),repeat=12):
 p=dict(zip(labels,bits))
 if all(sum(p[t] for t in R)==1 for R in rows):exact.append([t for t in labels if p[t]])
print(json.dumps(dict(rows=rows,baseA=baseA,baseB=baseB,edges=edges,profiles=profiles,actual_exact_words=exact),sort_keys=True,separators=(',',':')))
