# Universal GF3 affine row minority onehot; exact consistency and paired Max2Lin identities.
# Finite seeded coefficient coordinate search, no universal solver or global optimum.
import json,sys,random,hashlib,collections,numpy as np
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=np.asarray(D['rows'],dtype=np.int32);n=len(R);B={}
for rr in R:
 v={int(i):1 for i in rr};b=1
 while v:
  k=max(v);a=v[k]
  if k in B:
   z,t=B[k];b=(b-a*t)%3
   for i,c in z.items():
    d=(v.get(i,0)-a*c)%3
    if d:v[i]=d
    elif i in v:del v[i]
  else:
   inv=1 if a==1 else 2;B[k]=({i:c*inv%3 for i,c in v.items()},b*inv%3);break
 if not v and b:raise Exception('affine inconsistent')
F=[];C=[];y0=[];d=0
for i in range(n):
 if i not in B:F.append({d:1});C.append(i);y0.append(0);d+=1;continue
 v,b=B[i];a={};z=b
 for j,c in v.items():
  if i==j:continue
  z=(z-c*y0[j])%3
  for t,e in F[j].items():a[t]=(a.get(t,0)-c*e)%3
 F.append({t:e for t,e in a.items() if e});y0.append(z)
M=np.zeros((n,d),dtype=np.int16)
for i,terms in enumerate(F):
 for j,c in terms.items():M[i,j]=c
Y0=np.asarray(y0,dtype=np.int16);assert np.all(Y0[R].sum(axis=1)%3==1) and np.all(M[R].sum(axis=1)%3==0)
adj=[[] for _ in range(n)]
for j,row in enumerate(R):
 for i,v in enumerate(row):adj[v].append((j,i))
assert all(len(a)==3 for a in adj)
pairs=np.array([(a,b) for g in adj for i,a in enumerate(g) for b in g[i+1:]],dtype=np.int32);ar,ai=pairs[:,0,0],pairs[:,0,1];br,bi=pairs[:,1,0],pairs[:,1,1]
def choice(Y):
 z=Y[R];eq=np.stack((z[:,1]==z[:,2],z[:,0]==z[:,2],z[:,0]==z[:,1]),axis=1);assert np.all(eq.sum(axis=1)==1);return eq.argmax(axis=1)
def stat(Y,keepword=False):
 t=choice(Y);cnt=np.bincount(R[np.arange(n),t],minlength=n);mixed=int(np.sum((cnt==1)|(cnt==2)));C=2*mixed;s=(t[ar]-ai)%3;u=(t[br]-bi)%3;S=int(np.sum(s==u)+np.sum(s==(-u)%3));assert 3*C==8*n-2*S
 x=(cnt>=2).astype(np.int8);e=max(0,int(x.sum())-n//3);assert e==max(0,(int(np.sum(cnt==2))-int(np.sum(cnt==1)))//3);q=np.sum(x[R],axis=1)%2
 for _ in range(e):
  v=min(np.flatnonzero((cnt==2)&(x==1)),key=lambda i:(sum(int(2*q[j]-1) for j,k in adj[i]),int(i)));x[v]=0
  for j,k in adj[v]:q[j]^=1
 D=int(n-q.sum());assert 3*D<=2*C and x.sum()<=n//3
 s={'C':C,'S':S,'W':int(x.sum()),'D':D,'word_sha256':hashlib.sha256(x.tobytes()).hexdigest()}
 if keepword:s['word']=x.tolist();s['ternary_y']=Y.tolist()
 return s
def cost(Y):
 t=choice(Y);cnt=np.bincount(R[np.arange(n),t],minlength=n);return int(np.sum((cnt==1)|(cnt==2)))
out={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'GF3_affine_rank':len(B),'dimension':d,'scope':'finite actual sparse affine GF3 search; exact objective and legal trim checks, no generic','records':[]};best=None
for seed in range(3):
 r=random.Random(20261229+seed);x=np.array([r.randrange(3) for j in range(d)],dtype=np.int16);Y=(Y0+M@x)%3;start=stat(Y);steps=[];score=start['C']//2
 for it in range(8):
  order=list(range(d));r.shuffle(order);moves=0
  for j in order:
   c=M[:,j];opts=[score]+[cost((Y+k*c)%3) for k in [1,2]];a=min(range(3),key=lambda k:opts[k]);
   if a:Y=(Y+a*c)%3;score=opts[a];moves+=1
  steps.append({'pass':it,'moves':moves,'C':2*score})
  if not moves:break
 s=stat(Y,True);out['records'].append({'seed':seed,'start':start,'passes':steps,'end':{k:v for k,v in s.items() if k not in ('word','ternary_y')}});print(seed,start,s['C'],s['D'],flush=True)
 if best is None or (s['D'],s['C'])<(best['D'],best['C']):best=s
out['best']=best;open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
