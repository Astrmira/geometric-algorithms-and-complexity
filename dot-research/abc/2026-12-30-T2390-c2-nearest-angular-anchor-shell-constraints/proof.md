# C2: nearest angular anchors force pairwise shell margins, without precision or radius normalization

This is a geometric necessary condition on costly low-overlap ball traces. Unlike a fixed cube/shell normalization, it works at every actual interpoint distance through a single stock anchor list per point. It does not eliminate the very-small-curvature relative scale.

## 1. The interpolation lemma

Let P be N distinct points in Euclidean R^d and fix 0<delta<1. Cover the unit direction sphere by a finite partition into sets of Euclidean diameter at most delta; at most C_d delta^{-(d-1)} sets suffice. For example, use the 2d signed maximum-coordinate charts in R^(d-1), subdivide the corresponding [-1,1] charts into cubes of side proportional to delta, and use the Lipschitz normalization map. Resolve all boundary ties consistently.

For each stock point p and every occupied direction cell, choose the closest actual stock point q != p in this cell relative to p (choose ties in a fixed stock order). Write S_p for this finite anchor bank. It depends solely on the stock and the direction partition, not the query.

For any open ball B(c,R) define g(x)=R²-||x-c||², so hits have g>0. Suppose p,u are distinct hits and q is the anchor in the same direction cell as u-p. Write w=c-p, t=||u-p||, s=||q-p|| <=t, and e_u=(u-p)/t, e_q=(q-p)/s. The point y=p+(s/t)(u-p) satisfies exactly

  g(y)=(1-s/t)g(p)+(s/t)g(u)+s(t-s).

Since ||q-p||=||y-p||=s, the power change is

  g(q)-g(y)=2s w·(e_q-e_u) >= -2s||w|| delta.

Consequently

  g(q) >= (1-s/t)g(p) + s[g(u)/t + t-s - 2||w|| delta].

If p and u are hits but q is not a hit, the exact inequality gives necessarily

  g(u)/t + t-s <= 2||w|| delta,                       (1)

and in particular

  0<g(u)<=2delta||c-p|| ||u-p|| <=2delta R ||u-p||,
  0<=||u-p||-||q-p|| <=2delta R.                      (2)

No assumption that p lies near the sphere's boundary is needed. This remains valid for closed balls: hits have g>=0 and missed anchors g<0, which merely changes some weak inequalities. In the degenerate c=p case every anchor in an occupied hit direction is necessarily hit.

The same statements hold for arbitrary positive-definite quadratic norms using the transformed Euclidean geometry, but the anchor partition then depends on that fixed norm.

## 2. Low pair-codegree bound

Consider a finite set of distinct actual ball traces A, each represented by one actual open ball B_A. Define a hit incidence (A,p), p in A, to be charged when S_p intersects A. Let lambda_pair be a bound for the number of distinct traces containing any unordered pair of stock labels. Each charged incidence is witnessed by one of the ordered stock pairs (p,q), q in S_p, so the total number of charged incidences is at most

  C_d delta^{-(d-1)} lambda_pair N.                  (3)

Every other incidence satisfies (1) and (2) for every other hit u in its actual trace, with that trace's chosen actual parameters. This argument uses stock labels and distinct traces, not a count of their continuous representations.

In particular suppose M actual traces, each with k>=2 hits, have average incidence degree Mk/N much larger than lambda_pair delta^{-(d-1)}. Then all but an O(lambda_pair delta^{-(d-1)} N/(Mk)) fraction of hit incidences satisfy (1). For any trace containing at least two uncharged hits p,u, both directions of (2) imply

  max(g_A(p),g_A(u)) <= 2delta R_A ||p-u||.

Moreover if p is uncharged and u,v are other hits in a common direction cell relative to p, the common nearest stock anchor has distance s to p, and both hit distances lie in [s,s+2delta R_A]. Thus their radial-distance difference is at most 2delta R_A.

These are necessary conditions on any family with polynomially large average degree and bounded pair-codegree, at a shrinking delta selected as a small inverse power of N. In R³, (3) costs O(delta^-2 lambda_pair N), not the coordinate bit complexity.

## 3. Low pairwise trace-overlap or expensive-cover distribution

For families with pairwise trace overlap at most zeta k, direct pair anchors alone do NOT bound the number of charged incidences: a single pair can occur in many traces. Under the exponentially decaying overlap distribution from main note 112, one can however obtain a high-order reuse version as follows.

At each stock point p order directions by a fixed finite partition as above. In each cell select the first L closest stock labels, or all labels if fewer than L (ties fixed). Let S_p^(L) be the total anchor bank of at most C_d delta^{-(d-1)}L labels. A hit u whose rank in its occupied cell is at least L, with

  g_A(u) / ||u-p|| > 2delta ||c_A-p||,

forces all L nearest anchors in that cell into A by the interpolation lemma. More generally (1) shows that an anchor at distance s <= ||u-p|| is forced if the left side of (1) exceeds the right. If the same p has L other hits in a single cell, the farthest one is at rank at least L; this observation avoids an unsupported stock-density assumption.

Suppose the overlap law is

  mu{I: |I∩A|>=j} <= (ln N)^{O(1)} N^-1 exp(-lambda j)

for each fixed actual trace A (as in note 112), with k=Theta(ln N) and lambda>0 fixed. For each pair (p,cell), all traces that hit p and all L chosen anchors in that cell have mass at most (ln N)^{O(1)} N^-1 exp(-lambda(L+1)): choose any actual trace in that event as reference. There are at most C_d delta^{-(d-1)} N occupied pairs. By a union bound their total mass is at most

  C_d delta^{-(d-1)} (ln N)^{O(1)} exp(-lambda(L+1)). (4)

For delta fixed, L=C ln ln N makes this tend to zero. For delta=N^-sigma, choose L=Theta(ln N) with coefficient exceeding (d-1)sigma/lambda; to retain L<k, sigma must be sufficiently small relative to lambda and the k/ln N constant. Thus outside a low mass set, an actual hit p cannot see an angularly robust hit u past the L-th stock candidate in that cell. Also, for any u whose rank is at least L, writing its cell's L-th nearest stock distance as s_L, it cannot satisfy g_A(u)/||u-p||+||u-p||-s_L > 2delta ||c_A-p||. This is not a bound forbidding an isolated short-rank angular hit.

## 4. Limits and independent controls

The scale in (1)-(2) is the actual radius R, not the local trace diameter D. If R/D is arbitrarily large then these constraints can be weak in that local geometry. A shell patch at extremely small D/R can fail every useful fixed angular resolution even while curvature remains significant at its own scale. Also (4) is high-order and applies only when a bank of L stock points is forced, not to every singly charged incidence. No proof of the unrestricted C2 low-codegree or high-transversal obstruction is claimed here. The companion exact rational controls check Euclidean same-direction and angular perturbation cases, true ball powers, rank filtration, pair charges, and an explicit tiny-curvature arc control.
