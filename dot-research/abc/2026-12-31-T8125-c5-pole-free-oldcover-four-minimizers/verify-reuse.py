import sys,json,math,itertools,collections,gzip,base64,hashlib
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);A=[list(map(int,r))for r in A];prev=1;sg=1
 for i in range(n-1):
  h=next((h for h in range(i,n)if A[h][i]),None)
  if h is None:return 0
  if h!=i:A[i],A[h]=A[h],A[i];sg=-sg
  z=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    q=A[j][k]*z-A[j][i]*A[i][k];assert q%prev==0;A[j][k]=q//prev
   A[j][i]=0
  prev=z
 return sg*A[-1][-1]
def sg(x):return (x>0)-(x<0)
def spheres(P,J):
 # Independent cofactor construction, rather than discovery Cramer's center.
 R=[[dot(P[j],P[j]),*P[j],1]for j in J];v=[(-1)**a*det([r[:a]+r[a+1:]for r in R])for a in range(5)];assert v[0]
 g=math.gcd(*map(abs,v))*sg(v[0]);v=[x//g for x in v];assert v[0]>0 and all(dot(v,r)==0 for r in R)
 return v

def mask(J):return sum(1<<i for i in set(J))
def check(root,details,raw4,raw5,qbelow,above,pair,extra):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);assert n==16
 J4=list(C(range(n),4));J5=list(C(range(n),5));I5={J:i for i,J in enumerate(J5)};S=[spheres(P,J)for J in J4]
 Ds={x['node']:set(x['D'])for x in details['details']};assert sorted(Ds)==[14945,15305,41216,41639]and all(len(d)==29 for d in Ds.values())
 D0=Ds[14945];Pat=[]
 def basis(w,J):return I5[tuple(sorted((*J,w)))]
 def add(D,req,forbid,used,M,tag):
  h,r,f=mask(M),mask(req),mask(forbid);assert h&r==r and not h&f and not r&f and all(0<=i<len(J5)for i in used)
  Pat.append((frozenset(D),r,f,frozenset(used),tag))
 def basic(D,rows,tag):
  for M,w,J,_ in rows:add(D,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M,tag)
 basic(D0,raw4['certificates'],'k4');basic(D0,raw5['certificates'],'k5');basic(D0,qbelow['certificates'],'qbelow')
 for M,w,J,*_ in above['certificates']:add(D0,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M,'above')
 for M,u,v,Pu,Pv,J,*_ in pair['certificates']:
  add(D0,[u,v],set(J)|set(i for j in Pu+Pv if j!=-1 for i in J4[j]),[basis(u,J4[j])for j in Pu if j!=-1]+[basis(v,J4[j])for j in Pv if j!=-1]+[I5[tuple(sorted((*J,u,v)))]],M,'joint')
 def reuse(D,k):
  H=[mask(J5[j])for j in D];P0={(r,f)for Dold,r,f,used,t in Pat if not(set(Dold)^D)&used};mp=[]
  for r,f in sorted(P0,key=lambda x:(x[0].bit_count()+x[1].bit_count(),x)):
   if not any(a&r==a and b&f==b for a,b in mp):mp.append((r,f))
  tot=ex=0;R=[]
  for J in C(range(n),k):
   m=mask(J)
   if not all(m&h for h in H):continue
   tot+=1
   if any(m&r==r and not m&f for r,f in mp):ex+=1
   else:R.append(J)
  return [tot,ex,len(R)],R,len(P0),len(mp)
 before={i:{k:reuse(D,k)[0]for k in range(7)}for i,D in Ds.items()}
 residual=set(reuse(Ds[41216],4)[1]);assert len(residual)==6
 assert len(extra['certificates'])==14 and not extra['unrejected_sets'] and not extra['failed_numeric_certificates']
 seen=set();hit=set();nstrict=0;nrow=0
 D=Ds[41216]
 for M,w,J,qs in extra['certificates']:
  M=tuple(M);assert M in residual and w in M and (M,w) not in seen;seen.add((M,w));hit.add(M);assert 1<=len(J)<=5 and len(J)==len(set(J))==len(qs)
  lam=[F(*x)for x in qs];assert all(q>=0 for q in lam)and sum(lam)==1
  R=[]
  for j in J:
   assert 0<=j<len(J4)and not(set(J4[j])&set(M));z=S[j];p=P[w];y=dot(z,[dot(p,p),*p,1]);assert y
   s=sg(y)*(-1 if basis(w,J4[j])in D else 1);R.append([s*a for a in z]);nrow+=1
  z=[dot(lam,col)for col in zip(*R)];assert z[:4]==[0]*4 and z[4]<=0;nstrict+=int(z[4]<0)
  add(D,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M,'supplement')
 assert hit==residual
 after={i:{k:reuse(D,k)[0]for k in range(7)}for i,D in Ds.items()}
 assert all(after[i][k][2]==0 for i in Ds for k in range(5))
 assert after[14945][5][2]==0
 return dict(before=before,after=after,supplement_farkas=14,supplement_movement_sets=6,supplement_power_signs=nrow,supplement_strict_negative=nstrict,minimum_moved_lower={i:(6 if after[i][5][2]==0 else 5)for i in Ds})
if __name__=='__main__':
 # All five old raw groups have been checked by the separate movement-distance verifier.
 details=json.loads(sys.argv[2])if sys.argv[2].startswith('{')else json.load(open(sys.argv[2]))
 if len(sys.argv)>3:R=[Path(f).read_bytes()for f in sys.argv[3:]]
 else:
  L=[[]]
  for rr in sys.stdin:
   rr=rr.strip()
   if rr=='END':break
   if rr=='NEXT':L.append([]);continue
   L[-1].append(rr)
  R=[gzip.decompress(base64.b64decode(''.join(L[i])))for i in range(4)]+[base64.b64decode(''.join(L[4])),gzip.decompress(base64.b64decode(''.join(L[5])))]
 expect=[(284024,'50fe2bb8baa9504cca75435d566681d7c812a3d0183150aa446e2b0d302876ab'),(1136091,'6ff972a4ae0b5ef26cdd3f794dcd8e4a656526fea88ed9567768b596a077f583'),(84098,'abf901b3862d044b82f89edc86ec14ff593058fb68ba73130fd790d10c536d32'),(178443,'92f5ded1579541436decf6b0e8caad4d4033ba00e1eb41d86c0fd83cb8f169ea'),(1512,'c5eea3ffccffcbaac7ab347b52a70c3b374b1d12ae9cfcbf26b41d453243a53b'),(29450,'ca0a756983cfc9dc75d05ecc7f2ec94c6f015329a09762c28d6020fb4d221644')]
 assert len(R)==6
 for a,b in zip(R,expect):assert (len(a),hashlib.sha256(a).hexdigest())==b
 ans=check(sys.argv[1],details,*map(json.loads,R));raw=json.dumps(ans,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='',flush=True)
