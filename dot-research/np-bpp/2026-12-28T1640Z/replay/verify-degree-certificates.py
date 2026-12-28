import json,sys,itertools,hashlib
def verify(source,cert):
 n=source['n']; rows=source['rows']; cs=[[0,0] for _ in range(n)]
 for row in rows:
  for v,s in row:cs[v][s]+=1
 g=[int(a>=b) for a,b in cs];R=[];C=[];H=[];F=[]
 for row in rows:
  p=[v for v,s in row if s==g[v]];m=[v for v,s in row if s!=g[v]]
  if len(p)==3:R.append(p)
  elif len(p)==2:C.append(m+p)
  elif len(p)==1:H.append(m+p)
  else:F.append(m)
 sizes=[3]*len(R)+[2]*len(C);ids={(i,j):k+1 for k,(i,j) in enumerate((i,j)for i,s in enumerate(sizes)for j in range(1,s))}
 M=1+len(ids);pairs={}
 if cert['degree']==2:
  for (a,u),(b,v) in itertools.combinations(ids.items(),2):
   if a[0]!=b[0]:pairs[u,v]=M;M+=1
 assert M==cert['M']
 echelon={}
 for word,qref in cert['witnesses']:
  p=list(map(int,word));assert len(p)==len(sizes) and all(0<=v<s for v,s in zip(p,sizes))
  x=0
  for j,r in enumerate(R):x|=1<<r[p[j]]
  while True:
   y=x
   for j,(a,b,c) in enumerate(C):
    if x>>a&1:y|=1<<(c if p[len(R)+j] else b)
   for a,b,c in H:
    if (x>>a&1) and (x>>b&1):y|=1<<c
   if y==x:break
   x=y
  q=sum(all(x>>u&1 for u in r) for r in F)
  direct=sum(all((x>>v&1)!=int(s==g[v]) for v,s in r) for r in rows)
  assert q==direct==qref and q>0
  active=[ids[i,j] for i,j in enumerate(p) if j]
  v=1
  for a in active:v|=1<<a
  if cert['degree']==2:
   for a,b in itertools.combinations(active,2):v|=1<<pairs[a,b]
  # Opposite pivot order to the acquisition run.
  while v:
   j=(v&-v).bit_length()-1
   if j not in echelon:echelon[j]=v;break
   v^=echelon[j]
 assert len(echelon)==M==len(cert['witnesses'])
 return {'seed':source['seed'],'degree':cert['degree'],'M':M,'rank':len(echelon),'verifiedBadRows':len(cert['witnesses']),'rowRechecks':len(cert['witnesses'])*len(rows),'fullRank':True}
import pathlib
input=json.load(open(sys.argv[1]));certs=[]
for i in range(len(input['sources'])):
 cl=[]
 for d in (1,2):
  parts=[json.load(open(f)) for f in sorted(pathlib.Path(sys.argv[2]).glob(f"cert-{i}-D{d}-part*.json"))]
  assert parts and [p['part'] for p in parts]==list(range(len(parts)))
  cl.append({'degree':d,'M':parts[0]['M'],'witnesses':[w for p in parts for w in p['witnesses']]})
 certs.append(cl)
out=[]
for s,cl in zip(input['sources'],certs):
 for c in cl:out.append(verify(s,c))
print(json.dumps(out,indent=2))
