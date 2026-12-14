from itertools import product,combinations
def words(n): return [''.join(w) for w in product('01',repeat=n)]
n=signs=0
for j in range(3):
 i=j+4
 d=i+7
 for start in range(3):
  for W in combinations(words(4),8):
   p=next(i for i in range(4) if len({w[i] for w in W})>1)
   bit=max('01',key=lambda b:sum(w[p]==b for w in W))
   xs=['0'*start+w for w in W if w[p]==bit][:4]
   marker=next('0'*start+w for w in W if w[p]!=bit)
   p+=1+start
   b=d-i-p
   Y=['0'*i+w for w in ['0','10','110','111']]
   ys=[Y[k] for k in range(3)]
   def labels(x):return x.ljust(d,'0')
   E=[('0'*j,labels(x)) for x in xs[:3]]+[('0'*i,labels(marker))]+[(y,labels(xs[0])) for y in ys]
   for u,v,extra in product(range(4),range(4),range(2)):
    s=labels(xs[u]);t=labels(Y[v])
    hits=[l for l,(y,x) in enumerate(E) if t.startswith(y) and s.startswith(x[:max(0,d-len(y)-b-extra)])]
    assert hits==([u] if u<3 else [])+([3] if extra else [])+([4+v] if v<3 else [])
    signs+=len(E)
   n+=1
print('eight-extension charts',n,'seven-label signs',signs)
