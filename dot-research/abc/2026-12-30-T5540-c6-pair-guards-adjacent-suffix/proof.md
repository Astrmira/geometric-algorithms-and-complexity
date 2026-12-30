# Pair-midpoint covariance guards force adjacent interior suffix contacts in the 5D tangent stock

This is a structural strengthening of the existing five-dimensional ordinary simplex-facet blocker construction, not a proof of eliminating all its remaining mixed simplex facets. It limits every mixed exposed face's interior original contacts, including the previous difficult repeated-macro 2+1 case.

## 1. Physical stock and additional guards

Fix a finite set of distinct rational planar macro sites p_i, 1<=i<=n, and rational d not parallel to any nonzero difference p_i-p_j. Let M>=4 and |u_i|<1/4 be fixed rational numbers. For sufficiently small positive rational delta, form the actual five-dimensional lifted sites

    V(x,y)=(x,y,x^2,xy,y^2),
    A_it=V(p_i+delta t d)+delta u_i D_d V(p_i+delta t d),
    t=1,...,M.

This is the same tangent-Veronese stock used in the earlier rich-line DHJ blocker. A general affine score on 5D may be written as a quadratic planar polynomial q(z), with symmetric quadratic part H. Its evaluation on A_it is exactly

    q(p_i+delta t d)+delta u_i partial_d q(p_i+delta t d).

For every unordered pair i,j put e=p_j-p_i and n=(-e_y,e_x), and add three actual auxiliary points: V((p_i+p_j)/2), and G_ij^+,G_ij^- obtained by adding the three quadratic-moment coordinates of

    K_ij^±=C_ij e e^T ± (e n^T+n e^T)

to V(p_i), with C_ij>0 rational chosen as in the earlier guard construction. Thus the two guard scores are

    q(p_i)+C_ij e^T H e ± 2e^T H n.

For every designated macro line L with affine equation ell_L and nonzero normal w, and integer t0 in [1,M], the usual designated supporting score is

    (ell_L(z)-delta t0 w·d)^2.

All new auxiliary points are strictly positive on all these designated scores for sufficiently small delta. At midpoint lifts this is the stated square; if ell_L(mid)=0 it equals delta^2 t0^2(w·d)^2>0, and otherwise it stays positive for small delta. For guards choose C_ij large enough that C_ij(w·e)^2±2(w·e)(w·n)>0 for every designated w with w·e!=0, possible by finiteness. If w·e=0 the covariance contribution vanishes and the same ordinary shifted-square argument at p_i gives strict positivity. Consequently every old designated exposed face and its original extreme points remain unchanged upon adding these auxiliary points. In a DHJ block the earlier rank argument gives the designated rich facets and all original labels are vertices. The number of new auxiliaries is at most 3*binom(n,2), independent of M.

## 2. Universal adjacent-suffix contact theorem

For the augmented physical stock, consider any supporting nonnegative affine score with a zero at an original interior suffix label A_it (2<=t<=M-1). The following dichotomy holds for all sufficiently small delta, after fixing the finite macro stock, M,u_i,d and guards:

* Either d^T H d=0 and the entire suffix row A_i1,...,A_iM is contacted (hence a nonsimplicial face whenever M>=6 and these originals are all vertices);
* Or d^T H d>0. Every pair of original interior contacts, including the difficult case of precisely two different macros, has suffix indices differing by at most one. Moreover if at least three distinct macros are contacted they all lie on one affine line.

This holds for any exposed face, including one supported jointly by auxiliary guard points, not just original-only candidates or original simplices. It does not exclude mixed faces whose three original contacts share the same/adjacent suffixes.

## 3. Proof with explicit finite constants

Let the contacted macro's suffix score be f_i(T). Expanding exactly,

    f_i(T)=q(p_i)+delta(T+u_i) D_i
                 +delta^2(T^2+2u_i T) C,
    D_i=partial_d q(p_i),   C=d^T H d.

At interior zero f_i(t)=0, both f_i(t-1),f_i(t+1)>=0. Their sum is 2delta^2 C, so C>=0. If C=0, f_i is linear with an interior zero minimum and is identically zero. This proves the first alternative. Otherwise scale q by a positive constant so C=1. The two adjacent inequalities give

    |D_i+2delta(t+u_i)| <= delta.                       (1)

In particular |D_i|<=delta(2M+2). Using the exact zero equation yields |q(p_i)|<=K delta^2 with K=4(M+1)^2. The same bounds hold at every contacted interior macro, regardless of the other support contacts.

Now suppose A_it,A_js are both interior contacts at distinct macros. Let e=p_j-p_i,n=e_perp and C_ij be the positive fixed guard parameter. At the added midpoint,

    0<=q((p_i+p_j)/2)=(q(p_i)+q(p_j))/2 - e^T H e/4.

Consequently H_ee=e^TH e <=4K delta^2. The two covariance guard inequalities give

    0<=q(p_i)+C_ij H_ee,
    2|H_en| <= q(p_i)+C_ij H_ee,

so H_ee>=-K delta^2/C_ij and |H_en|<=K(1+4C_ij)delta^2/2. Write d=alpha_ij e+beta_ij n. Therefore

    |e^T H d| <= P_ij delta^2,
    P_ij=K[|alpha_ij| max(4,1/C_ij)
               +|beta_ij|(1+4C_ij)/2].

All P_ij are fixed finite constants. Since D_j-D_i=2 e^T H d, subtracting (1) at the two contact macros gives

    |t-s| <= 1+|u_i-u_j|+P_ij delta
           < 3/2+P_ij delta.

Take delta<1/(2 max P_ij), omitting a vacuous zero maximum restriction. Then |t-s|<2, so integer suffix indices differ by at most one. For two contacts in the same macro, (1) directly gives |t-s|<=1. This proves the pair theorem uniformly over all supporting normals without any limiting compactness or generic tuple assumption.

If three contacted macros p_i,p_j,p_k were noncollinear, write d=a(p_j-p_i)+b(p_k-p_i). The same pair bounds imply

    |d^T H d| <= (|a|P_ij+|b|P_ik)delta^2.

The left side equals 1. There are finitely many noncollinear macro triples, so a further sufficiently small common delta contradicts each one. Thus all distinct contact macros lie on one line. Again the sufficient bound is finite and explicit.

The designated support survivors and all original vertices in the previous blocker construction are unchanged. The strengthening therefore preserves the near-one transversal estimate and the vanishing auxiliary proportion. It narrows any remaining simplex involving auxiliary guards to one or two adjacent suffix indices and at most two macros or one macro line, but does NOT itself rule out a mixed auxiliary-edge + three-original simplex.

## 4. Exact replay

Run python check.py. It constructs small genuine rational physical stocks with three collinear or noncollinear macro sites, five suffixes, explicit independent rational u_i and generic d; every auxiliary coordinate is computed literally. It uses the explicit above P_ij bounds to choose small enough rational delta and independently enumerates every five-point support candidate by exact integer 5x5 cofactors in homogeneous dimension six. For both the original and augmented stock, it recovers all actual facet zero sets from exact signs. The augmented runs verify the asserted adjacent-interior-suffix/collinearity dichotomy, including the row-full-support alternative. The original unguarded controls need not satisfy it. In addition a genuine six-site rich line with independent rational u_i verifies exact rank-five designated facets at each of five suffixes and strict guard/midpoint support margins, independently of the facet enumeration.
