
@functools.lru_cache(None)
def sum_global_bank(q):
 assert q>1
 B=[(m,h) for m,h in sum_tangent_bank(q) if m>=1]
 n=10**12;u=F(math.isqrt((n*n*q)//1)+1,n)
 assert u*u>q and u>1
 p,_=direct_pi()
 h=F(math.ceil(10**8*2*(atan_box(u)[1]-atan_box(1/u)[0])/p),10**8)
 B.append((F(1),h))
 return tuple(B)

def pair_sum_global_args(code,arg):
 (bank,)=arg
 assert type(bank)==list and 1<=len(bank)<=64 and len(set(map(tuple,bank)))==len(bank)
 M=sum_global_bank(q0);adj=direction_rank(code);out=[]
 for e,f,j,mode in bank:
  assert all(type(x)==int for x in (e,f,j,mode))
  assert 0<=e<28 and 0<=f<28 and e!=f and adj[e]>>f&1 and 0<=j<len(M) and 0<=mode<4
  m,h=M[j];assert m>=1
  A=times(diff(f,e),2);B=diff(28+f,28+e)+diff(56+f,56+e)
  if mode>=2:A=times(one0,2)+times(A);B=times(one0,2)+times(B)
  if mode%2:A,B=B,A
  out.append(form(B,times(A,-m),times(one0,-h)))
 return (out,)
