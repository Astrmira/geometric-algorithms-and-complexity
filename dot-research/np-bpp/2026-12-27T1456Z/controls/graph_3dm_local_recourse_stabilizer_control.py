import itertools,random,json,hashlib
rng=random.Random(20261227)
def xor_colors(E,M):
 p=0
 while M:
  b=M&-M;M^=b;p^=1<<E[b.bit_length()-1][2]
 return p
def basis(xs):
 B={}
 for x in xs:
  v=x
  while v:
   j=v.bit_length()-1
   if j in B:v^=B[j]
   else:B[j]=v;break
 return B
def pms(E,m,A,B,allowed):
 A=sorted(A); options={a:[i for i in allowed if E[i][0]==a and E[i][1] in B] for a in A}
 if len(A)!=len(B):return
 def rec(j,used,M):
  if j==len(A):yield M;return
  for i in options[A[j]]:
   b=E[i][1]
   if b not in used:yield from rec(j+1,used|{b},M|1<<i)
 yield from rec(0,set(),0)

def stab(menu):
 p0=next(iter(menu)); return {p0^p for p in menu if {q^p0^p for q in menu}==set(menu)}
def region(E,m,S):
 boundary=[i for i,(a,b,c) in enumerate(E) if (a in S)!=(m+b in S)]
 internal=[i for i,(a,b,c) in enumerate(E) if a in S and m+b in S]
 Ftab={};W=None
 for mask in range(1<<len(boundary)):
  F=[boundary[j] for j in range(len(boundary)) if mask>>j&1]
  if len({E[i][0] for i in F})!=len(F) or len({E[i][1] for i in F})!=len(F):continue
  A={a for a in S if a<m}-{E[i][0] for i in F};B={b-m for b in S if b>=m}-{E[i][1] for i in F}
  tab={}
  for M in pms(E,m,A,B,internal):tab.setdefault(xor_colors(E,M),M)
  if tab:
   f=sum(1<<i for i in F);Ftab[f]=tab
   s=stab(tab);W=s if W is None else W&s
 assert W is not None
 return {'boundary':sum(1<<i for i in boundary),'internal':sum(1<<i for i in internal),'Ftab':Ftab,'W':W}

def connected_components(E,m,removed):
 adj=[[] for _ in range(2*m)]
 for i,(a,b,c) in enumerate(E):
  if i not in removed:adj[a].append(m+b);adj[m+b].append(a)
 seen=set();out=[]
 for u in range(2*m):
  if u in seen:continue
  seen.add(u);q=[u]
  for v in q:
   for z in adj[v]:
    if z not in seen:seen.add(z);q.append(z)
  out.append(frozenset(q))
 return out
out=[]
for L in (2,3,5):
 m=3*L; E=[]
 for i in range(L):
  a,b,c=3*i,3*i,3*i
  cols=[[-1,2,0],[1,1,0],[1,2,0]]
  for x in range(3):
   for y in range(3):
    if cols[x][y]>=0:E.append((a+x,b+y,c+cols[x][y]))
  E.append((a,3*((i+1)%L),c+2))
 maps=[list(range(m)) for _ in range(3)]
 for p in maps:rng.shuffle(p)
 E=[tuple(maps[k][x[k]] for k in range(3)) for x in E];rng.shuffle(E)
 assert len(set(E))==3*m and all(sum(e[k]==j for e in E)==3 for k in range(3) for j in range(m))
 assert len(connected_components(E,m,set()))==1
 Sset=set()
 for i,j in itertools.combinations(range(len(E)),2):
  Sset.update(S for S in connected_components(E,m,{i,j}) if len(S)==6)
 R=[region(E,m,S) for S in sorted(Sset,key=lambda s:tuple(sorted(s)))]
 # independent original region-owned generators with tracked elimination
 B={};gens=[]
 for ri,r in enumerate(R):
  for v in sorted(r['W']):
   if not v:continue
   x=v; expr=0
   while x:
    j=x.bit_length()-1
    if j in B: x^=B[j][0];expr^=B[j][1]
    else:
     idx=len(gens);gens.append((ri,v));B[j]=(x,expr^(1<<idx));break
 assert len(gens)==L
 target=(1<<m)-1
 allpm=list(pms(E,m,set(range(m)),set(range(m)),range(len(E))))
 assert len(allpm)==4**L+2**L
 globalmenu={xor_colors(E,M) for M in allpm}
 span={0}
 for ri,v in gens:span|={x^v for x in span}
 assert globalmenu=={target^v for v in span}
 M=allpm[0];initial=xor_colors(E,M);x=initial^target;expr=0
 while x:
  j=x.bit_length()-1;v,e=B[j];x^=v;expr^=e
 replacements=0
 for idx,(ri,v) in enumerate(gens):
  if not expr>>idx&1:continue
  r=R[ri];F=M&r['boundary'];p=xor_colors(E,M&r['internal']);M=(M&~r['internal'])|r['Ftab'][F][p^v]
  S=[E[i] for i in range(len(E)) if M>>i&1];assert len(S)==m and len({e[0] for e in S})==len({e[1] for e in S})==m
  replacements+=1
 S=[E[i] for i in range(len(E)) if M>>i&1]
 assert len(S)==m and all(len({e[k] for e in S})==m for k in range(3))
 out.append({'L':L,'m':m,'regions_acquired':len(R),'region_nonzero_stabs':sum(len(r['W'])>1 for r in R),'global_PM_count':len(allpm),'global_parity_menu_size':len(globalmenu),'translation_rank':len(gens),'initial_even_color_count':(initial^target).bit_count(),'actual_replacements':replacements,'exact':True,'raw_sha256':hashlib.sha256(json.dumps(E,separators=(',',':')).encode()).hexdigest(),'word_sha256':hashlib.sha256(M.to_bytes((len(E)+7)//8,'little')).hexdigest()})
print(json.dumps(out,sort_keys=True))
