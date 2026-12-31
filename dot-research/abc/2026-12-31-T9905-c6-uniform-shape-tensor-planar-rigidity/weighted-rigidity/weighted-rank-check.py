import itertools,json,time,math
cases=[('generic',[1,8,-3,-6],[8,-1,4,-2],[8,-1,-4,2]),('generic2',[2,5,-3,-4],None,None),('matched',[2,5,-2,-5],[5,-2,5,-2],[5,-2,-5,2]),('matchedSwap',[2,5,-5,-2],[5,-2,-2,5],[5,-2,2,-5]),('balanced',[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1])]
def HJ(n):
 for a in itertools.product(range(5),repeat=n):
  if 4 not in a:continue
  yield [sum((t if x==4 else x)*4**(n-1-i) for i,x in enumerate(a)) for t in range(4)]
def rankmod(n,a,prime):
 piv={};nnz=0
 for E in HJ(n):
  row=dict(zip(E,[v%prime for v in a]))
  while row:
   j=min(row);v=row[j]
   if j not in piv:
    iv=pow(v,prime-2,prime);row={k:x*iv%prime for k,x in row.items()};piv[j]=row;nnz+=len(row);break
   w=piv[j]
   for k,x in w.items():
    z=(row.get(k,0)-v*x)%prime
    if z:row[k]=z
    elif k in row:del row[k]
 return len(piv),nnz
def target(name,n):
 c2=math.comb(n,2);c3=math.comb(n,3)
 if name.startswith('generic'):return 1+2*n+3*c2+c3
 if name.startswith('matched'):return 2**n+n+2*c2
 return 2**(n+1)-1+c2
def basis(n,name,a,E,F):
 # Each basis term is a sum of coefficient times a product of null-row factors on indicated support.
 yield [(1,[])]
 for i in range(n):
  yield [(1,[(i,E)])];yield [(1,[(i,F)])]
 for i,j in itertools.combinations(range(n),2):
  yield [(1,[(i,E),(j,E)])]
  yield [(1,[(i,F),(j,F)])]
  yield [(1,[(i,E),(j,F)]),(-1,[(i,F),(j,E)])]
 M3=lambda w:sum(c*v**3 for c,v in zip(a,w))
 if name.startswith('generic'):
  for I in itertools.combinations(range(n),3):
   yield [(M3(F),[(i,E) for i in I]),(-M3(E),[(i,F) for i in I])]
 else:
  for k in range(3,n+1):
   for I in itertools.combinations(range(n),k):
    if M3(E)==0:yield [(1,[(i,E) for i in I])]
    if M3(F)==0:yield [(1,[(i,F) for i in I])]
def verifybasis(n,name,a,E,F):
 W=list(itertools.product(range(4),repeat=n));H=list(HJ(n));count=0;dim=0
 for B in basis(n,name,a,E,F):
  dim+=1
  values=[]
  for w in W:
   values.append(sum(c*math.prod(g[w[i]] for i,g in T) for c,T in B))
  for line in H:
   assert sum(a[t]*values[line[t]] for t in range(4))==0
   count+=1
 assert dim==target(name,n)
 return count,dim
out=[]
for name,a,E,F in cases:
 for n in range(1,7):
  t=time.time();rank,nnz=rankmod(n,a,1000003);nul=4**n-rank;assert nul==target(name,n)
  q={'name':name,'a':a,'n':n,'vars':4**n,'lines':5**n-4**n,'rankMod':rank,'nullity':nul,'nnz':nnz,'sec':time.time()-t}
  if E is not None and n<=5:
   count,dim=verifybasis(n,name,a,E,F);q['basisChecks']=count;q['basisDim']=dim
  out.append(q);print(json.dumps(q),flush=True)
print(json.dumps({'complete':True,'rankChecks':len(out),'basisChecks':sum(q.get('basisChecks',0) for q in out)}),flush=True)
