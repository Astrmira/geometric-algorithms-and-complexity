# A fixed-gap obstruction to acquiring a near dual from every high-girth YES inventory

## 1. Statement and scope

There exist connected proper square cubic incidence inventories of arbitrarily large size N, incidence girth at least a positive constant times log N, with a true binary exact-one material cover, but with **every legal row-side dual word having physical parity defect at least δN** for one absolute δ>0. A legal word has at most N/3 selected IDs. Its defect is the number of original opposite-side rows with even selected incidence. This is a method obstruction to a hypothetical universal near-dual seed for all YES instances; it is not a lower bound for arbitrary solvers.

The construction is the transpose of a repaired full independent-permutation lift of one fixed nine-material inventory. It uses a first-moment fixed-gap proof, not exact repeated-kernel lifting, and makes no claim about numerical rank or the structure of all lifted odd words. It does not conflict with choosing a different, explicitly three-colored hard reduction family. No raw stock or new large lift was accessed. C3 proof; Graph and C7 independently checked the entropy and repair arguments conceptually. The finite replay checks the base and local counting identities only.

## 2. A fixed dual-YES, primal-NO base

Use materials e_ij for i,j in {0,1,2}. There are three left owner rows L_i, three right owner rows R_j and three color rows U_c. Material e_ij belongs to L_i,R_j,U_{c(i,j)}, with color matrix

    0 1 0
    2 0 2
    1 2 1

Each color occurs three times. Thus this is a proper connected square cubic inventory on nine material IDs and nine row IDs; every row has three distinct materials, each material has three distinct rows, and the row scopes and material incidence triples are distinct. The three U rows form an exact dual cover, because each material has one U owner.

A primal exact-one cover must choose one e in each L and R row, hence a permutation of the three columns in the three left rows, and those three chosen edges must have three distinct colors. All six permutations fail. For example, row 0 can supply color 1 only from its middle column; then row 2 would have to supply color 1 from one of the other two columns, a repeat. If row 0 supplies color 0, row 2 supplies color 1 or 2; if it supplies 2 through the middle column, row 1 also supplies 2 through one of the outside columns. Otherwise the two remaining columns force a repeated color 0 or 2. Direct enumeration is also included in the replay. In particular the base has no exact-one cover. The replay enumerates all 130 legal words, minimum defect 2, no exact word, and checks the dual U.

## 3. Full independent permutation lift and exact type count

More generally fix a connected proper square cubic base with n material and n row IDs, and no primal exact-one cover. Let L be a positive integer. Replace each material and row by L distinct fibers. For each of the 3n base incidences independently choose a uniform bijection from material copies to row copies. Denote N=nL. All original degrees and incidence types are preserved. A base dual exact cover repeats to a lifted dual exact cover for every choice of permutations.

Fix a binary lifted word. For material type v let p_v be its fraction of selected copies. For row type r let q_r be the empirical distribution on the eight triples of bits, in the fixed base incidence order. Its three marginal means are exactly the corresponding p_v. For a consistent integral type profile, the expected number of lifted words having this profile is

    E Z(p,q) =
      [ product_r Multinomial(L; L q_r) ] /
      [ product_v Binomial(L; L p_v)^2 ].                 (1)

Indeed, first choose the selected set in each material fiber, giving one factor Binomial(L; Lp_v) for each v. At every base incidence, its image is independently uniform among row-fiber subsets of the prescribed size. The denominator of that probability contains one factor Binomial(L; Lp_v) per incidence, hence three factors per material. At each row type the number of possible arrays producing its specified joint table is exactly the displayed multinomial coefficient. Independence across incidence bijections gives the product. Inconsistent or unavailable integral profiles have count zero.

Use natural logarithms, binary entropy h, and categorical entropy H with 0 log 0 = 0. The usual multinomial upper bound is exp(LH(q)). The binomial lower bound for an integral type p is exp(Lh(p))/(L+1): a binomial random variable with parameter p has its type count at a mode, whose probability is at least 1/(L+1); the endpoint case is immediate. Therefore (1) is at most

    (L+1)^(2n) exp(L Φ(p,q)),
    Φ = sum_r H(q_r) - 2 sum_v h(p_v).                  (2)

There are at most (L+1)^(9n) possible profiles, allowing one count per material and eight per row without imposing consistency. This crude bound is enough. n is fixed for the theorem below.

## 4. Strict entropy gap under near count-one

Suppose first that every q_r is supported on the three count-one triples. Every pair of its three coordinates determines the full triple. If X_1,X_2,X_3 have this law, then

    3 H(q_r) = sum_{i<j} H(X_i,X_j)
             <= 2 sum_i h(p_i).                       (3)

Equality requires all three pairs independent. But count-one means that P(X_i=X_j=1)=0 for every distinct pair, so independence forces p_i p_j=0. The means sum to one; hence exactly one marginal equals one, the others zero. This is a point mass.

Summing (3) and using cubic incidence yields Φ<=0. If equality held, every row would be pure and the shared p_v would be a binary exact-one base cover, contrary to the hypothesis. The set of consistent profiles with every row supported on count-one triples is nonempty (all marginals 1/3, each row uniform on its three count-one triples), closed, and compact. Entropy is continuous on it. Thus its maximum Φ is -a<0 for some constant a depending only on this fixed base.

Write b_r for the mass of q_r off the count-one triples. By compactness and continuity there exists ε>0 such that every consistent profile with (1/n) sum b_r <= ε has Φ <= -a/2. Otherwise a sequence with average bad mass tending to zero and Φ>-a/2 has a convergent subsequence contradicting the exact maximum. This gives a fixed positive strict entropy gap on a whole neighborhood, not only at exact feasibility.

For a physical word of weight w<=N/3 write n_i for the number of rows with i selected slots. Its parity defect is D=n_0+n_2; cubic counting yields n_0-n_2-2n_3=N-3w>=0. Its ordinary bad-row count P=n_0+n_2+n_3 is therefore at most (3/2)D. If a lifted legal word has D<=δ_1 N, with (3/2)δ_1<=ε, its type profile is in the strict entropy neighborhood. From (2) and the profile count, the expected number of such words is at most

    (L+1)^(11n) exp(-aL/2) -> 0.                        (4)

By the first-moment inequality, with probability tending to one no legal word has defect <=δ_1N. This is a fixed-gap NO, not merely exact NO. For the fixed nine-material base in §2 all assumptions are met. The proof is uniform in sheet number L, but the constant a here depends on the fixed base; it is not a claim of uniformity over growing arbitrary bases.

## 5. Connected high-girth repair preserving the gap and exact dual

Connectivity of the initial lift holds with probability tending to one. Gauge the labels of the fibers along a spanning tree of the connected base incidence graph. Tree-edge bijections become identity; the cotree permutations, conditional on the tree gauge, remain independent uniform permutations. Their number is 3n-2n+1=n+1. The lift is disconnected only if they share a nontrivial invariant subset of sheet labels; use one of size s<=L/2. For a fixed s-set, a uniform permutation preserves it with probability 1/Binomial(L;s). The union bound is

    sum_{s=1}^{floor(L/2)} Binomial(L;s)^(1-(n+1)) = o(1),

since n+1>=2 and even the exponent -1 case tends to zero (separate s=1, use Binomial(L;s)>=Binomial(L;2) for the remaining s).

For girth take g=floor(0.01 log_2 L). A simple lifted cycle projects to a nonbacktracking closed base walk: a reversal of the last base incidence would reverse the actual lifted edge as the cover has unique local incidences. There are at most 2n*3*2^(ell-1) oriented base walks of length ell, and L choices of starting sheet. Expose bijections as necessary along the walk. On a prospective simple cycle the final departure slot is fresh since its endpoint was not visited before (aside from the closing root) and its outgoing incidence differs from the incoming one. The root's final type differs from the first departure type; an already occupied incompatible target slot makes closure impossible. Otherwise at most ell previously exposed pairs from the relevant permutation are fixed, so closure has conditional probability at most 1/(L-ell). The expected count C of simple cycles of length less than g is hence O(n 2^g). For fixed n, Markov's inequality gives C<=L^0.02 with probability tending to one.

Assume both good events and the gap event (4). While a short cycle remains, choose one of its edges e=(r,v). Find another edge e'=(r',v') of the same base incidence type, with both endpoints at graph distance greater than g from both endpoints of e, and not on any short cycle. Such a donor exists: the type has L edges; bounded cubic degree excludes O(2^g) edges by distance, and at most gC edges lie on short cycles. This is o(L), and the short-cycle count never increases. Swap endpoints to (r,v'),(r',v). It is a legal change of the same incidence permutation, preserving all degree constraints, type labels, properness, and the repeated exact dual.

No new cycle of length less than g is created. A cycle using exactly one new edge needs a long old cross-path by the distance condition. A cycle using both new edges either uses an old cross-path, also too long, or an old path between the two donor endpoints that avoids the donor edge. The latter has length at least g-1 since the donor was on no short cycle. Adding the two new edges gives length greater than g. Existing unaffected cycles do not change, and the chosen cycle disappears. Thus at most C switches suffice.

The swaps can also preserve connectedness. The chosen edge e has a short-cycle alternate path that avoids the distant donor. Removing e' first leaves at most two components; e is still on that alternate cycle in one component. Removing e therefore does not split any component further. If removing e' disconnected the graph, its endpoints lie in different components while both ends of e lie in one; the two crossed replacement edges reconnect them. If the graph remained connected, adding edges cannot disconnect it. Inductively the resulting inventory is connected.

For every fixed binary word the switch changes parity outcomes at at most two actual rows, without changing weight. Hence the repaired gap is at least δ_1N-2C >= (δ_1/2)N for sufficiently large L, simultaneously for all legal words. Girth is at least g=Theta(log N) as n is fixed. The repair can be performed in polynomial time by scanning bounded-length nonbacktracking walks and same-type donors; the theorem here only needs existence. The repeated dual exact cover is unchanged. All successful events have probability tending to one.

## 6. Transpose and interpretation

Apply the construction to §2 and transpose each repaired incidence matrix. The original dual exact cover is now a true primal exact-one cover with exactly N/3 selected physical materials. A legal dual word of the transpose is precisely an original legal primal word, and its parity defect is precisely the old primal defect. Consequently **every** legal dual word of the new high-girth YES has defect >=(δ_1/2)N. Let δ=δ_1/2.

In a near-dual matching reduction, a bad material is one with number of U owners different from one. Its count is at least the dual parity defect, so on this family any such candidate U incurs linearly many bad materials. A paid-boundary or exact-bad-bit branch cannot get a sublinear bad-material count merely from the YES promise. This excludes one general seed-acquisition premise, not all ways to solve these inventories, and not the possibility of constructing a special NP-hard reduction with explicit dual covers.

The proof is self-contained for one fixed base. It does not use the different deterministic 3-power exact-repeat rank-preservation theorem, nor infer fixed-gap behavior from exact rank preservation. There is no large numerical replay here and no assertion that every random lift is good.

## 7. Finite replay scope

The accompanying fixed synthetic replay checks, in exact integer arithmetic where possible:

- 6,544 integral count-one row profiles with denominator 1 through 32, verifying (3) after exponentiating and clearing integer factors, and exactly 96 pure equality profiles.
- 37,448 binary arrays for row lengths 1 through 5, with 1,286 empirical joint-table multinomial checks and 440 marginal denominator checks.
- The explicit N=9 base: all 130 legal words, no exact cover, minimum legal parity defect 2, and the supplied exact dual verified.

These finite checks support the algebraic counting identities and the fixed small counterexample. The logarithmic-girth family and fixed positive gap are proved analytically in §§3–6, not measured on any raw inventory.
