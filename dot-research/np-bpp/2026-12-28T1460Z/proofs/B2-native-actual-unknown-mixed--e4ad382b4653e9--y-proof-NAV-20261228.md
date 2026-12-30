# Sharpen genuine mixed-tag NU36 to NU4, and sharply exclude NU3

2026-12-28. NAV strengthening of the mixed-operation tag algebra. This is a fixed finite mathematical computation plus literal pair-case proof, not a native experiment. It materially lowers the constant arity in the robust paid-tag backend and in the exact projection presentation. The earlier proofs remain valid unchanged.

## 1. Terms and exact one-exception behavior

Keep P={A,O,M,X}, \Phi(p,q,r,s)=p(q,r,s) as composition of the actual symmetric idempotent ternary Boolean operations. Define F(p,q)=\Phi(p,p,q,q), G(p,q)=\Phi(p,p,p,q), H(p,q)=F(G(p,q),q), with the previous exact formulas. In particular F returns q iff p=M, otherwise p; G returns q iff p=X, otherwise p; H returns p for guard A/O and q for nonguard M/X. As before the two ternary terms
\[
K(x,y,z)=\Phi(x,\Phi(x,z,z,y),\Phi(x,y,y,z),H(y,z)),
\quad L(x,y,z)=F(G(x,y),G(F(x,y),z))
\]
are respectively true majority on each of {A,O},{A,X},{O,X} and true majority on {M,X}. All terms are idempotent and all pairs of distinct tags are closed under \Phi (previous proof: common mixed-layer bit in guard/nonguard pairs, constant mixed layers in guard pair, self-duality in M/X pair).

Write the repeated tag p as failure-bit 0 and exceptional tag q as failure-bit 1. In a one-exception test, term outputs are in {p,q}, so the failure mask of a term is the set of exceptional input positions where its output is q instead of p.

The following exact facts about \Phi and K are useful.
- For the ordered guard pair (A,O) or (O,A), \Phi's induced action on failure bits is AND of the three inner failure bits when the outer failure bit is 0, OR when it is 1. This follows by orienting the two constant mixed-layer values by repeated tag as zero; Boolean duality interchanges the two orientations. K is majority, hence has no failure positions.
- For (A,M) and (O,M), with guard repeated and M exceptional, \Phi on failure bits is AND of the three inner bits when outer is zero, MAJ when outer is one. For the reverse ordered pair (M,A) or (M,O), it is MAJ when outer is zero, OR when outer is one (complement the two tag bits). In both orientations \Phi itself has no one-exception failures. K has no failure when guard is repeated; when M is repeated, exception at x succeeds and exception at y or z fails. To check K for guard=0,M=1, note H(y,z)=y AND z. When x=0 both middle expressions are yz, giving K=yz. When x=1, the two middle expressions are z and y respectively (majority of duplicated bit), and K=MAJ(z,y,yz)=yz. Thus K on this pair is simply y AND z: repeated guard always succeeds, repeated M fails at y or z. Duality gives the O/M cases.
- For (A,X),(O,X), with guard repeated, \Phi on failure bits is AND when outer is zero, XOR when outer is one. For the reverse ordered pair, it is XOR when outer is zero, OR when outer is one by complement and odd XOR duality. K is true majority on these pairs. The term \Phi itself fails only in the X-repeated orientation, with exception at one of its three inner positions; exception at the outer position succeeds.
- On (M,X), with M repeated, \Phi is MAJ when outer is zero, XOR when outer is one (compare on one-one mixed layer where M=0,X=1). With X repeated it is XOR when outer is zero, MAJ when outer is one. Thus \Phi itself has no failure when M is repeated; when X is repeated it fails at any of the three inner exception positions, succeeds at the outer position. To compute K on the pair use M=0,X=1: H(y,z)=z. If x=0 the middle values are z,y, outer MAJ(z,y,z)=z. If x=1 the middle values are y,z, outer XOR(y,z,z)=y. Hence K equals z when x=M, y when x=X. In the M-repeated case K fails only at z, in the X-repeated case only at y. L is majority on this pair.

These facts cover all six unordered distinct pairs, with both repeat directions. Equal-input cases hold by idempotence. Every assertion can alternatively be recovered by evaluating the two mixed Boolean layers of \Phi.

## 2. A four-input term with a single exceptional failure, then genuine NU4

Define
\[
Q(a,b,c,d)=\Phi(b,a,c,d),\qquad
S(a,b,c,d)=\Phi(K(a,b,c),K(b,a,d),Q,Q).
\]
For four tag inputs all p except one q, analyze S with the preceding failure bits.

1. On the guard pair A/O, both K terms output p. The outer failure bit is zero, so the AND of the inner failure bits is zero because the first inner K has bit zero. The two Q outputs need not be checked.
2. On guard/M with guard repeated, both K terms and Q output p, so S does too. With M repeated and q a guard, outer K(a,b,c) fails exactly when the exception is at b or c. Inner K(b,a,d) fails exactly when exception is at a or d. These failure sets are disjoint. Q is 4-ary NU on that pair, so both Q outputs always p. If outer failure is 1, \Phi acts OR on inner failure bits, all zero by disjointness. If outer failure is 0, \Phi acts majority on the three inner failure bits, at most one of which is 1. Thus S always outputs p.
3. On guard/X, both K terms always output p, so outer bit zero and first inner bit zero. With guard repeated the induced \Phi is inner AND, and with X repeated it is inner XOR. In either case the result failure bit is zero (for XOR, the identical Q terms cancel).
4. On M/X with M repeated, outer K(a,b,c) fails only at c, inner K(b,a,d) fails only at d. Q always succeeds. If outer bit zero, the majority of the inner bits gives zero; if outer bit one, their XOR is zero since inner K also succeeds then. On M/X with X repeated, outer K fails only at b, inner K fails only at a. Q(b,a,c,d)=\Phi(b,a,c,d) succeeds exactly when the exception is at b and fails at the other positions. If outer bit one (exception b), \Phi acts inner majority on three zero bits, hence succeeds. If outer bit zero, \Phi acts inner XOR, so the identical Q outputs cancel and the result is exactly the inner K failure bit. This gives a failure ONLY when exception is at a.

Therefore S has precisely one exceptional failure among all four-input one-exception tests with p!=q: p=X, q=M at first argument a. In all other such tests S outputs p.

Now put
\[
 U_4(a,b,c,d)=L\bigl(S(a,b,c,d),S(b,c,d,a),S(c,d,a,b)\bigr).
\]
If the ordered pair is not (X,M), all three S terms return p, so U_4 does also by idempotence of L. If the ordered pair is (X,M), the possible sole failure positions of these three S terms are respectively a,b,c, all different. Thus at most one of their outputs is M instead of X; all belong to {M,X}, and L is majority on that pair. Therefore U_4 returns X. Equal inputs hold by idempotence. This is a genuine common FOUR-ary near-unanimity term on the full four-element tag domain:
\[
U_4(q,p,p,p)=U_4(p,q,p,p)=U_4(p,p,q,p)=U_4(p,p,p,q)=p.
\]
It consists solely of the previous superposition term combinations, so every actual T(R) and every derived triple-fiber tag table is preserved by it. No assumption about which original factors are present is new.

## 3. Sharp obstruction at arity three for the entire tag language

The improvement to arity four cannot be sharpened to a common ternary NU/majority polymorphism of all the admissibility relations. This is true even beyond terms in \Phi.

Let R be the full 3-bit Boolean NAND relation, all tuples except 111. Restrict attention to tag tuples in {A,M}^3. If all tags are M, take the three original tuples 110,101,011. Their coordinatewise majority is 111, outside R, so (M,M,M) is not in T(R).

Conversely ANY tag tuple in {A,M}^3 with at least one A preserves R. Suppose some three original NAND tuples had mixed output 111 under such a tuple. On an A-coordinate all three original entries must be one. At each of the other at most two coordinates, output one under either M or A means there can be at most one zero among the three original entries. Hence the three original tuples together have at most two zero entries. Each original tuple in R has at least one zero, giving at least three zeros, contradiction. Thus the forbidden all-ones output is impossible. This proves the exact restricted tag relation
\[
T(R)\cap\{A,M\}^3=\{A,M\}^3\setminus\{(M,M,M)\}.
\]
If a common ternary NU polymorphism of the four-element tag relations existed, apply it coordinatewise to the three allowed tag tuples (M,M,A),(M,A,M),(A,M,M). The NU identities force output (M,M,M), excluded. Contradiction. This requires no assumptions about its value on triples of three distinct tags. Therefore the universal tag language has genuine NU of minimum arity exactly four. The linked WNU width-(2,3) exact algorithm from earlier remains correct; ordinary ternary NU is a strictly stronger condition than linked WNU here.

## 4. Improved exact projection presentation and robust rate

The elementary projection argument from the previous NU36 theorem now uses 4 instead of 36: for any explicit tag relation T preserved by U_4, it is determined exactly by its projections to subsets of at most THREE coordinates. Induct on scope arity; if it exceeds 3, choose any four distinct coordinates. Each projection omitting one of these coordinates remains U_4-closed; a candidate z whose all <=3 projections appear has all four omit-one restrictions in those relations by induction. Lift each restriction to a complete actual tuple, and apply U_4 to those four tuples. At each coordinate at most one of them differs from the candidate, so the output is precisely z and belongs to T. The other implication is immediate. Empty or small scopes are handled directly.

Thus each explicit T(S) produced by the polynomial triple-agreement fiber algorithm can now be decomposed into O(a^3) actual projection constraints of maximum arity three (use all triples for scope size >=3, otherwise the whole table). Those tables have at most 4^3=64 tuples each; every projection remains U_4-closed. The earlier theorem constructs T(S) in polynomial time even for arbitrary original explicit table arity via the two witness pairs; the smaller projection presentation is an additional reduction, not a replacement for that construction or an unproved projected-membership oracle.

For a fixed-arity original tag bank with original factor arity r<=3, use the primary near-unanimity robust theorem of Dalmau, Kozik, Krokhin, K. Makarychev, Y. Makarychev and Opršal, https://arxiv.org/pdf/1607.04787 (v4), Theorem 2(1). Its power exponent denominator k=6|D|^r+7 can be taken as 391 for r=3 and |D|=4. For arbitrary original explicit factor arity we can now also use that SAME fixed r=3 language after splitting all actual tag tables into ternary projections. The smaller denominator and smaller projection count are genuine improvements over the NU36 bound with r<=35. The theorem's binary relation case permits k=31 (6·4+7) when the actual decomposed inventory has only unary and binary relations; this is not a universal pair-decomposition claim because Section 3 is a ternary obstruction to NU3.

Keep actual owner accounting exactly as before. If original factor e has physical owner count w_e and its entire tag-admissibility condition is exactly the conjunction of M_e final nonvacuous derived projection tests (including its needed triple fibers), give each test weight w_e/M_e. One original tag comparator violating physical summed owner mass P* violates derived tests of total at most P*. A robust solution violating total derived test weight V fails an original factor only if at least one of its tests fails, so verified actual whole-owner paid mass is at most M_max V, M_max=max M_e; for disjoint owner sets this is the actual count, otherwise use the prior summed-load upper bound/union verification. If W is total test weight, the expected whole-owner burden is bounded by
\[
 C M_{\max} W(P*/W)^{1/391}.
\]
The multiplier M_max now has only a cubic per-explicit-table-projection contribution, not power 35, plus any genuine triple-fiber multiplicity from the polynomial original arbitrary-arity recognition. It can still be large; do not infer a uniformly small physical loss without a sufficiently low measured comparator ratio/multiplicity. Direct constant-arity owners avoid that multiplicity. Exact mixed closure checks, actual original witness backfill, legal physical trim D<=2P_out+(N mod 3), and amplification remain as proved earlier. The constant 391 is still weak quantitatively and not a bound on general native optimization.

## 5. Finite exact replay

Use tag codes A=0,O=3,M=2,X=1, with high/low bits the outputs on two-one/one-one Boolean layers. Evaluate all terms by actual direct superposition on these layers. The finite control checks S on every p!=q and each of the four exception positions (48 checks), finding exactly the described one failure [p=X,q=M,first position,output M]. The same 48 U_4 tests all pass. The proof covers all inputs needed for NU identities, with idempotence from term closure; no unexamined operation table assumption is made.

# Scope

The common tag algebra admits exact four-ary NU, with a sharp obstruction to common ternary NU for the entire admissibility language. Consequently explicit arbitrary-arity mixed tag constraints admit a ternary projection representation, significantly strengthening the measured robust acquisition rate. This is not a theorem that all original nonlinear relations admit mixed tags or that their true paid comparator is small. The universal NP inclusion remains open.
