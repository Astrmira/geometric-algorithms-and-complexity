import sys,runpy,json,itertools
sys.argv=['central_h3_partial_middle_base.py','5','2'];A=runpy.run_path(sys.argv[0]);G=A['G'];P=A['P'];V=A['V'];patterns=A['patterns'];selectors=A['S'];F=A['C'][A['N']+len(A['enc'].clauses):];D=json.load(open('central-partial-middle5-physical-controls.json'))
# Keep only needed original names before creating second base to limit memory.
need=set(abs(x) for c in F for x in c);V={k:v for k,v in V.items() if v in need};del A
sys.argv=['central_h3_partial_cone_witness_base.py','central-h3-middle5-outer2-partial'];A=runpy.run_path(sys.argv[0]);VF=A['V'];NF=A['N'];CF=A['F'];need2=set(abs(x) for c in CF for x in c if abs(x) not in NF);VF={k:v for k,v in VF.items() if v in need2};del A
mp={7:15,5:7,4:5,2:3,1:1,0:0};B={(tuple(q['order']),q['mask']):i for i,q in enumerate(patterns)}
def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def mapval(X,actual,U,H,V):
 val={p:k in actual for k,p in P.items()}
 for k,v in V.items():
  if v in val:continue
  if k[0]=='rank':_,i,j,z=k;ok=False
  elif k[0]=='sign':_,(i,j,l)=k;ok=all(p in actual for p in (i,j,l)) and det(X,actual[i],actual[j],actual[l])>0;val[v]=ok;continue
  elif k[0]=='B_order':_,i,j=k;val[v]=i in actual and j in actual and actual[i]<actual[j];continue
  else:raise ValueError(k)
  if i in actual and j in actual:
   x,y=actual[i],actual[j];ok=(x,y) in U and U[x,y]==z//3+1 and H[x,y]==z%3+1
  val[v]=ok
 return val
N=0
for q in D:
 X=sorted(map(tuple,q['P']));n=len(X);C={(i,j) for i,j in itertools.combinations(range(n),2) if X[i][1]>X[j][1]};U={};H={};O=[0]*n
 for j in reversed(range(n)):
  for i in range(j):
   if (i,j) in C:continue
   U[i,j]=max([1]+[1+U[j,k] for k in range(j+1,n) if (j,k) in U and det(X,i,j,k)>0]);H[i,j]=max([1]+[1+H[j,k] for k in range(j+1,n) if (j,k) in H and det(X,i,j,k)<0]);O[i]|=sum(1<<(3*u+c) for u in range(U[i,j]) for c in range(H[i,j]))
 actual={};M=[]
 for i in range(n):
  inn=any(y==i for x,y in C);out=any(x==i for x,y in C);kind='M' if inn and out else 'S' if out else 'V' if inn else 'W';key=(kind,G.T.index(O[i]));assert key not in actual;actual[key]=i
  if kind=='M':M.append((i,mp[key[1]]))
 assert len(M)==5;ix=B[tuple(t for i,t in M),sum((det(X,*z)>0)<<j for j,z in enumerate(itertools.combinations([i for i,t in M],3)))]
 val=mapval(X,actual,U,H,V);val.update({z:i==ix for i,z in enumerate(selectors)});assert all(any(val[abs(x)]==(x>0) for x in c) for c in F)
 val=mapval(X,actual,U,H,VF)
 for v,c in NF.items():val[v]=all(val[abs(x)]==(x>0) for x in c)
 assert all(any(val[abs(x)]==(x>0) for x in c) for c in CF);N+=1
print('M5 ACTUAL CONDITIONAL CLAUSES PASS',N,'pattern clauses',N*len(F),'cone clauses',N*len(CF))
