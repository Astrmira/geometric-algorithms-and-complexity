from itertools import combinations
P=[(23079,54637),(54977,22298),(56183,56749),(73811,78627),(96694,69717)]
def o(i,j,k):
 a,b,c=(P[i],P[j],P[k]);return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
assert [(i,j) for i,j in combinations(range(5),2) if P[i][1]>P[j][1]]==[(0,1),(3,4)]
y=sorted(range(5),key=lambda i:P[i][1]); assert all(any(o(*t)<0 for t in zip(q,q[1:],q[2:])) for q in combinations(range(5),4));assert all(any(o(*t)>0 for t in zip(q,q[1:],q[2:])) for q in combinations(y,4));assert all(o(*t)>0 for t in [(0,1,2),(1,3,2),(3,0,2)])
for j in [3,4]:
 assert o(0,2,j)>0 and o(1,2,j)<0 and P[0][1]<P[2][1]<P[j][1] and P[1][1]<P[2][1]
O=[5,3,1,0,0]; f=[7,3,5,1,0];assert len(set(f))==len(f) and all(a&b==a for a,b in zip(O,f))
print('MATCH actual five-point bidirectional Hall failure; upward assignment remains feasible')
