# C5/C6 general-dimensional shallow hyperplane identity via deletion-dual h-polynomials; 5D k-set bound

Status: exact convex-geometry identity in any dimension d>=3, with explicit fixed-depth leading-count consequence, plus a sharper 5-dimensional k-set bound. This generalizes the earlier R^4 deletion-dual identity; no hardness/algorithm or H(16,3) closure is claimed.

## 1. Projection dual for every nonface, not just minimal nonfaces

Let P be n>=d+3 convex-position points in R^d, with every <=d+1 labels affinely independent. Fix a subset T with t=|T|<=d which is not an exposed face. Project the outside points along the direction space of aff(T) onto R^q, q=d-t+1, translating the image of T to zero. As proved previously, T is exposed exactly when origin lies outside the convex hull of the projected outside stock. No projected subset of <=q labels has origin in its affine hull, since that would give dependence with T on at most d+1 original labels. Thus origin is interior to the projected hull for a nonface, and every minimal zero-convex representation uses q+1 labels with positive coefficients. None of these observations requires T to be a minimal nonface (the earlier proof of positivity of the AFFINE T-coefficients did require minimality, but we no longer use that assertion). In particular a nonminimal T may have mixed signs on its part of the lifted Radon relation.

Define the same coefficient polytope
    L_T={lambda>=0 : sum lambda=1, sum lambda y_i=0}
on n-t outside labels. It has a strictly positive feasible point, dimension D=(n-t)-(q+1)=n-d-2>=1, and each vertex has exactly q+1 positive labels, by the earlier perturbation and support arguments. Let u_T be the number of outside labels in every support. A coordinate inequality is a facet iff its label is nonessential: remove any such label and the remaining projected hull still contains origin strictly inside an affinely independent support simplex, so all other coordinates can be positive while this one is zero. Distinct nonessential inequalities give distinct facets. The polytope is simple (exactly D zeros at every vertex) and its polar boundary K_T simplicial, with f=n-t-u_T vertices and codimension c=f-D=d-t+2-u_T>=1. All face sets of K_T are exactly the subsets of zero-coordinate complements of support sets. An outside deletion set U leaves T still a nonface iff it hits neither any essential coordinate nor the facet-intersection obstruction, equivalently U is a face of K_T (some support avoids U). We include the empty face.

The h-polynomial is
    h_T(z)=sum_{U in K_T} z^{|U|}(1-z)^{D-|U|}.
Write h_{T,i} zero outside 0..D, g_{T,i}=h_{T,i}-h_{T,i-1}. For i<=floor(D/2), 0<=g_{T,i}<=binom(c+i-2,i)<=binom(d-t+i,i) (g0=1), by the standard g-theorem/Hard Lefschetz of the earlier proof on this actual simplicial convex dual.

For exact replay, each q+1 support B of a nonface T comes from the unique affine circuit on the d+2 labels T union B: its coefficients on B have one common sign. Conversely if the coefficients of B in such a circuit all have one sign, project out aff(T) and normalize those coefficients to obtain a positive zero representation, so B is a support of a nonface. Mixed signs on T are allowed. This independently enumerates all supports even for nonminimal nonfaces, unlike a restriction to circuits whose positive and negative sides are exactly T and B.

## 2. Exact all-dimensional identity

Let m=floor(d/2) and let f_{t-1}(P) count faces of size t, with f_{-1}=1. Dehn-Sommerville for a simplicial d-polytope gives a fixed integer linear formula for its facets:

    f_{d-1} = sum_{t=0}^m b_t f_{t-1},
    b_t = sum_{j=t}^m w_j (-1)^{j-t} binom(d-t,j-t),

where w_j=2 except w_m=1 when d is even. Indeed express h_j=sum_{t=0}^j(-1)^{j-t}binom(d-t,j-t) f_{t-1} and sum the h-vector, using h_j=h_{d-j}. For later use b_m=1 if d even and 2 if d odd. Examples:
  d=4: (b0,b1,b2)=(0,-1,1);
  d=5: (12,-6,2);
  d=6: (0,2,-2,1);
  d=7: (-40,20,-8,2);
  d=8: (0,-5,5,-3,1).

Let F_i count oriented affine hyperplanes through d original labels with exactly i other labels on their strictly positive side; both orientations counted, 0<=i<=n-d. Define F(z)=sum F_i z^i. With p=1-z, independently retain each label with probability p. Then p^d F(z) is the expected number of oriented empty-positive-side hyperplanes through d retained labels. For full-dimensional samples this is the facet count and obeys the b_t formula.

The expected number of t-label faces of a sample S, using also the entire simplex as a face if |S|<=d, is

   E f_{t-1}(S) = p^t binom(n,t) - p^{d+2} sum_{T nonface, |T|=t} h_T(z).   (A)

This holds for each 0<=t<=m; t=0 has no nonfaces. Proof: once T is retained, every original exposed face remains a face; an original nonface remains missing iff its deletion set is a dual face. The conditional probability equals
 sum_{U in K_T} z^{|U|} p^{n-t-|U|}=p^{n-t-D} h_T(z)=p^{d-t+2}h_T(z).
Multiply by retention probability p^t. This also works for small samples: if all retained labels are affinely independent (<=d+1), no projected zero support can remain and any retained subset is a simplex face.

The sample size d requires no correction in the b_t formula: all t-subsets are faces of its (d-1)-simplex (including full if relevant), so f_{t-1}=binom(d,t). The formal h-transform sum_{t=0}^d binom(d,t) z^t(1-z)^{d-t}=1 gives h0=1 and other h=0, yielding b_t formula value two. This is exactly the count of two orientations through the d sites. For sample size below d, whether the formula gives negative or positive values is immaterial: its correction in the expectation has a factor z^{n-|S|}, of minimum degree n-d+1, and after dividing by p^d no coefficient up to degree n-d changes. Therefore combining the expected facet count and (A), expanding p^{-j}, gives the exact identity

  F_i = sum_{t=0}^m b_t binom(n,t) binom(d-t+i-1,i)
        - sum_{t=1}^m b_t sum_{T nonface, |T|=t}
                       (g_{T,i}-g_{T,i-1}),              (B)

valid for all 0<=i<=n-d. This is formal coefficient extraction from finite probability polynomial identities, not an estimate that discards relevant sample sizes. Unavailable h coefficients are zero, and binomial coefficients at nonnegative upper less than lower are zero.

For fixed d and i, n growing, only t=m can contribute leading order n^m. Since b_m>0, its missing-face correction is bounded above by b_m g_{T,i-1} (all g in their lower-middle range for large n) per missing T, with g_{-1}=0. There are <=binom(n,m) such nonfaces. The lower t coefficients contribute O_{d,i}(n^{m-1}) even with either signs, by their explicit binomial g bounds. Hence

  F_i <= b_m binom(n,m) binom(d-m+i,i) + O_{d,i}(n^{m-1}). (C)

We hold d,i fixed here. Binomial addition combines the leading base coefficient and the nonface term. This supplies explicit leading constants, not a claim of sharpness.

For the k-set polytope Q_k=conv{k-site sums}, full-dimensional, vertices correspond bijectively to strict k-caps. Any facet has d equal-score tied labels by GP, j chosen with 1<=j<=d-1, giving affine hypersimplex Delta(d,j) and binom(d,j) vertices. Its count is F_{k-j}; every vertex belongs to at least d facets. Thus for fixed k,d a direct consequence is
 s_k <= (b_m/d) binom(n,m) sum_{j=1}^{min(k,d-1)} binom(d,j) binom(d-m+k-j,k-j)
                              + O_{d,k}(n^{m-1}).
This is only an upper bound from facet incidence; the next section shows a stronger one in dimension five.

## 3. Improved cap bound in dimension five via the 2-simplicial polytope

For d=5, as in all dimensions, every 2-face of Q_k is a triangle: a positive-dimensional exposed face with q equal-score labels and j selected tied labels, 1<=j<=q-1, is Δ(q,j) of dimension q-1. Thus the genuine Kalai 2-simplicial convex-polytope lower bound applies: f1>=5f0-binom(6,2)=5s_k-15. A facet of Q_k is one of:
  T=F_{k-1}+F_{k-4} four-simplices (Δ(5,1), Δ(5,4)): each has 10 triangular 2-faces and 5 tetrahedral 3-faces;
  O=F_{k-2}+F_{k-3} rank-two/three hypersimplices Δ(5,2), Δ(5,3): each has 10 vertices, 30 edges, 30 triangular 2-faces, 10 three-dimensional facets (5 tetra and 5 octa). These counts follow directly by fixing coordinates outside a chosen tied-label subset, not a generic simplicial assumption about these facets.

Each 3-face of Q_k is a ridge incident to exactly two facets, so f3=(5T+10O)/2. Every 2-face has a two-dimensional face figure (dimension 5-2-1), a convex polygon; hence it is incident to at least 3 facets. Double counting gives f2<=(10T+30O)/3. Since the boundary of a full-dimensional convex 5-polytope is a 4-sphere, Euler s_k-f1+f2-f3+f4=2, f4=T+O. The Kalai lower bound yields

      4s_k <= f2-f3+T+O+13
            <= (11/6) T + 6O +13,
      s_k <= 11T/24+3O/2+13/4.                            (D)

This is stronger than the crude facet-vertex count s_k<=T+2O. Here the exact 2-simplicial lower bound is essential; the facets are not all simplices.

For d=5, (B) reads, with C=binom(n,2),
  F_i=2C binom(i+2,2)-6n binom(i+3,3)+12 binom(i+4,4)
         -2 sum_{A missing pair}(g_{A,i}-g_{A,i-1}).
Only missing pairs appear; their deletion duals have c<=5, hence g_i<=binom(i+3,3) through the middle. For k>=5 and n>=2k+5 all indices k-1,...,k-5 of g lie in the lower-middle range. The contribution per missing pair R=C-e to the weighted RHS (D) simplifies to
   (11/12)g_{k-5}+(25/12)g_{k-4}-(25/12)g_{k-2}-(11/12)g_{k-1}.
Thus it is at most L_k=(11/12)binom(k-2,3)+(25/12)binom(k-1,3). The coefficient of C is A_k=(11/12)(k^2-2k+3)+3(k-1)^2. The exact finite inequality after multiplying by 24 is

 24 s_k <= 24 A_k C +24 L_k R
      -n[66(binom(k+2,3)+binom(k-1,3))+
             216(binom(k+1,3)+binom(k,3))]
      +132(binom(k+3,4)+binom(k,4))
           +432(binom(k+2,4)+binom(k+1,4))+78.              (E)

Since R<=C, the leading n² coefficient is (A_k+L_k)/2; e>=5n-15 can be substituted for a slightly better explicit linear term. For k=5 this coefficient is 36.875 (295/8). This is an independent leading-cap tool for balls in physical R^4 (paraboloid lift in R^5), uniformly including degenerate physical inputs by the same strict-trace preservation plus convex-position perturbation as in the earlier C5 proofs. It does not improve or replace the separate, stronger R^4 cap counts for physical R^3 balls.

More generally, from the fixed-dimensional O(n^m) shallow cap counts, the standard Caro-Tuza random-priority integration on exact-k hyperedges supplies a safe omission Omega_{d,k}(n^{(k-m)/(k-1)}) for fixed k>m for (d-1)-dimensional ball ranges. This is only a direct consequence of the geometric leading bounds; no new hypergraph independence theorem is claimed.

## 4. Exact independent controls

The replay contains nine integer convex-position stocks: paraboloid lifts in dimensions 5,6,7,8; cyclic moment-curve stocks in all those dimensions; and an extra n=15 actual paraboloid d5 control where the fixed-k leading estimate applies at k=5. It recomputes all (d+1)-row determinants and oriented d-contact planes independently of the (d+2)-point Radon circuits. It catalogs all lower faces from convex hull facets and all nonface supports via circuits whose outside portion has one sign, allowing mixed signs on T. It directly enumerates dual faces, computes h,g and verifies all F_i exact coefficients. Independent deletion sample checks recompute which d-contact facets remain after removing small sets of labels and verify the projection support rule. For samples of size <=d, simplex-face convention is handled explicitly.

Across nine stocks: 164 nonface duals, 11298 affine determinants, 80625 strict plane signs, 9767 affine circuits and 64993 exact residuals; 2592 blocker supports, 786 of them from nonminimal nonfaces; 42934 dual face visits, 904 h-symmetry and 534 g checks, all 63 exact coefficient identities, and 3801 direct restricted-stock face comparisons. Dimension six has 10 nonminimal triple nonfaces; dimension seven has 11; dimension eight has 43 nonminimal four-nonfaces, so (B) is not tested solely on easy minimal cases.

The separate 5D k-set replay reconstructs every strict cap from signed five-contact planes and contact subsets; each oriented sign chamber is pointed with an extreme ray (exactly 5 tight labels under affine GP). It constructs facet labels and all their 2-,3-,4-coordinate-varying hypersimplex faces by fixing the remaining labels. All incidences, distinct cap sums, full Euler, actual face-ridge counts, and Kalai bound are checked. Three real convex stocks, 11 k-levels, 5677 affine determinants, 3717 oriented-contact sets, 14238 facets, 687960 face incidences, 4357 distinct cap-sum checks. The n15 physical R4-ball lift has s5=706 signed caps, T=1188, O=1238, the inequality (D) right side times24=57714 and the uniform finite bound (E) right side=62970. The fact that (E) is a uniform bound, not a tight stock-specific identity, is deliberate; (D) uses actual oriented levels. All results are count upper bounds, not claims of realizability of arbitrary nonface duals or sharp constants.