# GF(4)-linear recognition of affine NAE normal planes and constructive projective small-layer flags

## 1. From actual source affine constraints to local binary planes

As in the preceding source-only W parity bank (or any exactly verified source affine/NAE parser), solve all retained affine equations over GF(2). Each remaining actual NAE factor is precisely v_i(z)=L_i z+c_i != 0, a two-bit affine readout. Eliminate rank-zero/one factors or pin their surviving nonzero point when forced; this is exact within the bank. For strategic source strengthenings, a bank solution is a true original source solution but bank infeasibility is not an original source NO.

Greedily select full rank-two normal planes by rank increment two; skip contained planes; return structural UNKNOWN if an increment is one. For each selected actual basis factor let y_j denote its two actual affine readouts, not only its normals. All y_j jointly range freely over GF(2)^2 by independence. For each actual factor verify the unique direct-sum block decomposition

    v_i = sum_j T_ij y_j + gamma_i

with true transferred affine offset gamma_i=c_i+sum_j T_ij c_{b_j}. Require each nonzero block projection T_ij to have rank two; return structural UNKNOWN otherwise. Supports may now be arbitrarily large.

## 2. Complete acquisition of a GF(4)-linear code up to local binary chart changes

Identify a two-bit value with GF(4)=GF(2)[omega]/(omega^2+omega+1), e.g. bit pair (a,b) means a+b omega. Its linear automorphism group over GF(2) is GL(2,2), acting faithfully as all permutations of the three nonzero values. Define epsilon(T) as the sign bit of this permutation (0 even, 1 odd). This is not the determinant over GF(2), which is always one. The even subgroup is exactly the cyclic group of the three GF(4)-linear multiplications by nonzero scalars: multiplication by omega permutes the three nonzeros cyclically; these three maps exhaust the even permutations.

Allow local invertible value changes S_i at each actual factor, and S_j at every basis value. The affine expression in new coordinates is

    S_i v_i = sum_j (S_i T_ij S_j^{-1})(S_j y_j) + S_i gamma_i.

The new block is a GF(4)-linear multiplier if and only if its sign is zero, equivalently

    epsilon(S_i) + epsilon(S_j) = epsilon(T_ij).

These are actual binary equations on the bipartite block incidence graph, with one factor-side and one basis-side vertex. Verify them by components and ordinary parity propagation (or Gaussian elimination). For a selected basis factor its identity block forces compatible signs on its two copies. Choose any invertible matrix of each required sign (identity or a fixed transposition suffices). Every transformed nonzero block then really is multiplication by some alpha_ij in GF(4)*; compute and verify it on the four input values. If equations inconsistent, no local GL(2,2) charts can make all these blocks GF(4)-linear. If consistent, all block transports are simultaneously linear over GF(4). The parity criterion permits nontrivial cyclic holonomy (products of multipliers need not be the identity), unlike the preceding flat tensor test.

Completeness of the whole procedure for the claimed representation: if the actual family admits a common injective GF(4)-linear coordinate representation of its span by one-dimensional GF(4) readouts, regarded as binary rank-two planes with arbitrary local bases, every binary plane-rank increment is twice a GF(4) rank increment. The greedily chosen planes form a GF(4) basis; all block projections in those true charts are scalar multiplications or zero. Thus the earlier rank tests and the sign compatibility must succeed. Conversely the verified sign gauges above construct the GF(4)-linear readouts exactly. Unused binary free coordinates outside the joint normal span are irrelevant. No requirement of physical source graph or prescribed support pattern.

The selected basis values Z_j=S_j y_j are arbitrary GF(4) values prior to imposing the factors. Each actual requirement now takes the exact scalar form

    lambda_i·Z + eta_i != 0,

with actual lambda_i nonzero and eta_i=S_i gamma_i interpreted in GF(4). The invertible value change preserves the excluded zero. Include all basis factors themselves as real requirements (their readout changes are invertible, so Z_j != 0). If signs fail or subsequent structural solver fails, do not silently drop rows.

## 3. Exact homogenization to actual projective normal points

Introduce one formal GF(4) coordinate t_0. Each actual affine factor becomes the homogeneous nonzero requirement of the normal (lambda_i,eta_i) on (Z,t_0). Add one extra normal e_0=(0,...,0,1), imposing t_0 != 0. If a homogeneous solution exists, divide ALL coordinates by t_0 to obtain t_0=1; all evaluations remain nonzero because scaling by a nonzero field element preserves nonzero. Conversely every original affine solution gives a homogeneous solution at t_0=1. Thus arbitrary actual offsets are handled exactly, with no balance assumption and no extra nonlinear condition. The extra point is a mathematical constraint used only to normalize the homogeneous chart, not an extra physical clause.

Replace nonzero normals by their distinct projective points (one representative per proportionality class), storing each original owner. Nonzero evaluation depends only on the normal line. Work in their actual span (the added e_0 together with the independent basis-factor normals ensures full homogeneous rank, though the following argument also permits a restricted span). A solution is exactly a linear functional F on this span with F(a)!=0 at every actual projective point a. Recover the corresponding coordinate vector by ordinary GF(4) linear algebra if desired. This is the classical finite-field hyperplane-complement problem; recognizing a GF(4) code alone is not a general algorithm for finding such an F.

## 4. Verified modular-pair flag theorem

Let P be the distinct nonzero projective points spanning a d-dimensional GF(4) space W. Consider a flag of actual spans

    0=W_0 < W_1 < ... < W_d=W,   dim W_j=j,

each W_j spanned by the actual points it contains. Define its layer P_j=P∩(W_j\W_{j-1}). Choose any b_j in W_j\W_{j-1}; normalize the representatives of P_j to have b_j coefficient one (each has a nonzero coefficient and can be scaled uniquely). Write each as b_j+u_a with u_a in W_{j-1}.

A sufficient **pair property** is: for every two distinct points of P_j, the nonzero normalized difference u_a-u_b spans an actual earlier projective point in P∩W_{j-1}. This is a finite algebraic verification of a modular-coatom style relation on the given flag, not an assertion that all represented matroids have modular flags. It is invariant under changing b_j, since differences are then shifted/scaled uniformly.

Suppose F_{j-1} is nonzero on all earlier actual points. The extension is determined by t=F_j(b_j), and the nonzero requirements in layer j forbid exactly the values -F_{j-1}(u_a). For distinct layer points their forbidden-value difference is the nonzero evaluation of a scalar multiple of an earlier actual point, by the pair property. Therefore these forbidden values are all distinct. If |P_j|<=3 there is at least one permitted value of the four-element field; choose one and continue. If |P_j|>=4 no extension of any earlier admissible functional is possible (the distinct values cover the entire field, or already contradict existence of the earlier functional). Consequently for an individually verified pair-property flag, existence of a nonzero functional is EXACTLY that every layer has at most three points. Constructive search needs only four choices tested per layer.

Without the pair property, |P_j|<=3 still suffices by the plain forbidden-value count. Larger layers then do not certify impossibility. This distinction is important: the next acquisition algorithm will be allowed to use a small layer whether or not its differences satisfy modularity.

## 5. Mechanical small-coatom acquisition (no supplied flag)

At the current actual projective set of rank r, enumerate all subsets of at most three distinct projective points whose omission leaves rank exactly r-1. For each, form H as the span of the retained points, then take the exact projective flat consisting of ALL current points lying in H. Its outside layer is contained in the omitted subset and has at most three points. Choose the first such verified H, store this top layer/span, restrict to all points in H, and repeat. At rank zero stop. If no candidate found, return structural UNKNOWN, not an arbitrary bank NO. Each stage examines O(|P|^3+1) subsets with polynomial exact GF(4) arithmetic, and rank strictly decreases. A complete chain is a genuine small-layer flag, and reverse order extends a nonzero functional as in §4 (whether or not the pair property holds).

This greedy acquisition is guaranteed to find a full small-layer flag if a hidden pair-property flag with every layer at most three exists. The reason is a hereditary property under restriction to ANY actual flat H. Take the original flag's layers intersected with H, ignoring empty ones. Let W'_j be the span of the points in H from the original first j layers. When a layer is nonempty, choose one normalized representative b in H from it. For any other retained point a of the same original layer, the original pair property gives the normalized difference a-b proportional to an actual earlier point. Since a,b lie in H, that earlier point is in H and hence lies in W'_{j-1}. Thus all new points lie in b+W'_{j-1}; b is outside the earlier original W_{j-1}, so the rank increases exactly one. The same difference verification gives the pair property in the induced actual flag (its chosen normalization can use b, and the original coefficients are one). Layer sizes can only decrease. At completion its span is H by hypothesis. Therefore ANY flat restriction inherits the existence of a suitable flag, not merely restrictions to one unknown chosen flag. At each nonempty rank, the hidden flag's top layer supplies one of our enumerated omissions. Whichever greedy candidate we take, its actual flat retains the hereditary hypothesis. Induction proves full acquisition.

This proves a conditional polynomial algorithm, not a universal flag existence theorem. A verified supplied pair-property flag with a large layer may certify bank NO, whereas failure of the positive small-coatom acquisition alone supplies no such conclusion. Strategic source strengthening remains existence-only.

## 6. Strict connected proper bounded-occurrence source carrier with nonflat C3 holonomy and support three

This analytic carrier is not claimed to occur in a specific physical quartet. Use independent GF(4) variables Z_1,Z_2,Z_3 (two real Boolean bits each) per block. In each three-dimensional block require nonzero evaluation at the actual projective points

    e1;
    e2, e2+e1, e2+omega e1;
    e3, e3+(e2+e1), e3+omega(e2+e1).

With standard coordinate flag the first layer has one point, the next three and three. Within layer two all differences lie on the earlier point e1. Within layer three all lie on the actual earlier point e2+e1. The two points e2+e1 and e2+omega e1 yield two distinct transports to e1 versus e2, creating cyclic holonomy multiplication by omega; this is nonidentity, so the earlier complete flat tensor test fails. All blocks are even GL(2,2) multipliers so the GF(4) sign test succeeds (in fact with no change in natural charts). Some actual factors have support three, outside the sparse correspondence-colouring backend.

Connect a chain of disjoint blocks by adding the actual required point e_next1+e_prev3 between consecutive blocks. In the standard block-by-block coordinate flag this is an extra point in the next block's first layer. The pair difference of those two first-layer points is e_prev3, actual earlier. Thus the global flag remains pair-property with layer sizes at most three; all spans and connection points are actual. The constructive small-coatom acquisition works independent of identification of the hidden block flags.

Compile the above into ordinary proper OR3 source formula by the same exact affine/NAE semantics already used in earlier controls. Each chosen GF(4) linear output has two binary linear forms in the actual input bits. Multiplication by omega is the real binary map (a,b)->(b,a+b); other field scalars have the corresponding actual two-by-two binary maps. Compute each binary form by a chain of fresh private XOR2 gates, each gate p=u+v enforced by the four proper signed OR3 rows forbidding the four wrong triples (u,v,p). Distinct inputs and fresh gate outputs ensure proper rows; if a binary form has one input bit just use that bit directly. Every nonzero GF(4) form has independent two output normals, so they are distinct nonconstant readouts. Enforce their pair nonzero via NAE(r,output_1,output_2) with private r forced zero by four rows (NOT r OR ±s OR ±t), and the two complementary rows. Basis outputs use their own two explicitly independent actual bits and the same NAE pin gadget. These parsers are checked by complete eight-pattern local truth tables; the source variables and all auxiliaries have true backfill via integer Boolean assignments, without any hidden witness. This is an exact source-equivalence carrier, not a strategic restriction of the displayed formula.

Every basis bit belongs to at most five nonbasis forms (the relevant within-block combinations and at most one bridge point), and appears at most once per output, i.e. at most twice in a form. Its occurrence count is at most 2+5*8=42 (four OR3 occurrences per XOR gate input, and at most two direct NAE occurrences when used without a gate). Every private intermediate gate output has at most eight occurrences, final outputs/pin-reference bits at most six, pin spares four. Distinct fresh private sets yield proper distinct signed rows. The chain connects the whole actual source incidence (each two-output factor joins its input variables via NAE and verified XOR chains; basis sites join their two bits). The class is bounded occurrence, not balanced exact-five and not native logarithmic-girth. The formal extra normalization point e_0 is in its own top layer of size one since all offsets here vanish. This verifies a strict growing class where nonflat, support-three real source constraints have a polynomial constructive projective-geometry certificate.

## 7. Scope

We combine actual affine NAE backfill, finite group sign quotient, extension-field arithmetic and projective hyperplane geometry. All acquisition uses actual affine forms and fixed finite field, not unknown target labels. Classical finite-field matroid and arrangement ideas are acknowledged by the explicit elementary proofs above. The strict carrier is an analytic recognition example, not an algorithmic hardness comparison or a general source/NP claim. No ID0 run or tuning.
