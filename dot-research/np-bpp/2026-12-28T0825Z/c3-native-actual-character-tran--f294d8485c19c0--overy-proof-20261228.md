# Nonlocal character-translation prolongation of actual hard targets and exact integer eval-lattice saturation; quadratic mod3 certificate for Fano fixed point

2026-12-28, C3. Stronger than the prior exact polynomial iterative target-lattice projection (26,547 bytes), which has a genuine full growing Fano-fan NO fixed point. Multiply actual hard target equations by MEASURED binary characters before forming the exact integer evaluation hull on the expanded normal dictionary. All translated constraints remain valid for every true target. Exact integer intersection/mod2 projection still rank decreases and is polynomial for any fixed translation depth k (quasipolynomial at k=O(log N)), but no generic small depth/completeness. Strict SAME Fano-fan actual growing fixed-gap NO from previous proof: one-label character shifts (quadratic pair-character dictionary, O(N²) size) prove NO by modulo three, even though unshifted full arithmetic saturation leaves a growing invariant affine subchart. Three-label shifts also give a purely rational polynomial-calculus identity as independent mechanism. No new raw. Credit standard polynomial consequences/Boolean ideal and Walsh character multiplication, C3 eval-lattice HNF and C3/B4/C7 projection prolongation mothers; B4 overlap check: prior squarefree real/Boolean ideal and normal alias collision related but not this exact character-expanded integer hull plus phase contraction. No generic NP/QP/BPP inclusion.

## 1. Exact actual character equations, affine signs and expanded evaluation hull

Start with any actual affine GF2 chart preserving all true exact native words, whose homogeneous evaluation bits of the original actual materials are

       y_i = y0_i XOR φ(t_i),   φ∈H*,

with measured normal span H rank d, actual binary origin y0, including zero/repeated labels. All chart words are odd native words (selected bit 1−y_i, parity even for y on each actual original proper ternary row). Thus on any original row r with actual material IDs i,j,l,

       q_r(φ) = (1+ε_i χ_{t_i}(φ)+ε_j χ_{t_j}(φ)
                    +ε_l χ_{t_l}(φ))/4,                       (1)
       ε_i=(-1)^{y0_i},     χ_t(φ)=(-1)^{φ(t)}, χ_0=1.

This is exact because row y entries have even parity. If all y=0 the numerator four and q=count-three indicator one; otherwise two y=1, numerator zero and actual selected count one. Zero/duplicate normals present no issue since actual signs and all occurrences retained, then equal derived characters aggregated. Any true exact word has q=0 on every actual row.

For ANY measured shift set S⊆H containing zero, impose also the valid true target equations q_r χ_s=0, i.e.

       χ_s + ε_i χ_{s+t_i} + ε_j χ_{s+t_j}
                 + ε_l χ_{s+t_l}=0,        all r and s∈S.     (2)

They follow from actual character product χ_aχ_b=χ_{a+b}. Here χ_s denotes homogeneous character of the chosen linear form; if s came from the sum of actual affine evaluations, overall fixed sign would multiply whole equation and make no difference. (2) therefore correctly handles a recharted nonzero origin, not treating affine offsets as independent normal labels. Use each original row ID, though identical equations may be deduplicated by exact equality.

Construct actual expanded DISTINCT NONZERO normal dictionary

      T'= {all original nonzero t_i} ∪ {s,s+t_i : s∈S, i actual}
                                      minus {0}.

Zero character is constant1. Every derived label is its ACTUAL GF2 vector in the current measured basis, not an independent variable. Let z_t=φ(t) on T' (true binary evaluations, no sign offset needed for derived homogeneous dictionary), χ_t=1−2z_t. Thus (2) are integer linear equations in z with known constants, exact aggregation including cancellations/signs. They include s=0 original target, and other actual linear hard targets can always be retained explicitly. Every true exact native word yields an actual Boolean z satisfying them, by construction. Do not assume arbitrary values of derived characters consistent: we now use their exact true eval lattice.

Compute L' = Z-span of all TRUE homogeneous eval words on T' by previous polynomial diagonal Möbius/HNF closure. Since homogeneous zero origin belongs to the eval set, this is also its exact integer affine hull. The sign-transformed characters 1−2z on it are exactly the integer affine hull of their true character words (constant1 remains fixed). Intersect L' with (2) in integer coordinates using HNF/SNF (write z=B' u, solve exact integer matrix equation). If impossible, exact NO within this target-preserving chart. If nonempty, project its full integer affine solution lattice modulo two onto actual original phase coordinates: each z mod2 is in the true expanded binary evaluation code because L' mod2 equals it. Restrict to original normals and restore actual y0 offsets. Original dictionary still spans H, so this projection is an injective chart readout on phase points; the image is an actual affine subspace of the current chart, retaining ALL true exact words as in the mother proof. Gaussian rechart and repeat, recomputing all shifts/dictionary/signs in actual new coordinates. Strict shrink drops rank at least one; at most d strict rounds, then equality or exact NO. Singleton chart directly verified. Exact modulo-two projection of integer lattice solution set uses reduction of its actual particular solution and integer kernel generators, not real-nullspace approximation. This is a TARGET-SAFE nonlinear consequence mechanism, not a claim near words with defects retained.

### Mechanical size/time

One natural deterministic measured S is all sums of at most k distinct actual original normal labels (include zero; remove duplicates by actual vector equality). Repeated summands cancel over GF2, so enumeration up to k is complete for that chosen character translation bank. For n≤N distinct observed nonzero labels, |S|≤Σ_{j≤k} binom(n,j), hence polynomial N^{O(k)}; T' consists of forms of support length at most k+1 relative to original labels, size O(n|S|+n). Number of equations O(N|S|), arithmetic coefficients of actual row character sums small, exact Gaussian/Smith/Hermite time polynomial in actual derived input size and original phase rank (the eval-lattice proof bounds index and coefficient bits, independent of 2^d). Thus deterministic polynomial for fixed k, N^{O(log N)} for k=O(log N), but ONLY for producing its necessary chart/certificate, not solving arbitrary sources unless those conditions happen to decide. One may use a smaller verified S bank, or stop under a measured cap. Taking all k≤d eventually spans all characters if original normals span H; that's generally exponential, not a theorem of generic small depth.

The distinction from merely adding ordinary rational linear target prolongations: their `z` values are restricted to the exact integer affine lattice of TRUE binary evals on all new labels, hence preserve every affine congruence of all true evaluations on that dictionary; the mod2 projection can additionally force correlated phase restrictions and repeat. In strict Fano control below, a simpler odd-modulus contradiction from translated constraints suffices, so we do NOT claim it specifically requires the full HNF layer.

## 2. Same Fano-fan source: unshifted saturation has full fixed point

Use exactly the prior approved Fano-fan source (26,547-byte mother §§3–5): old graph K7, seven Fano line triples F={123,145,167,246,257,347,356}, each pair of old vertices in exactly one line. Each remaining selected basis triangle is replaced by fan of a fresh center with three triangles; exact old basis extension 124,125,126,127,134,135,136,137. Add fresh root vertex and root triangle o12. All measured homogeneous chart vectors exactly graphic cuts on this connected sixteen-vertex graph, rank15, actual 32 independent triangle row equations. Every actual exact word impossible since Fano mixed triangles would have fourteen cross-color pairs on seven vertices (maximum twelve). Nevertheless the unshifted whole integer eval target intersection projects onto EVERY phase residue; explicit integer singleton/pair coefficient witnesses and fan parity equations in that mother. Thus k=0 repeated arithmetic saturation stalls on full logical chart. Growing chain/actual occurrence-cloud and typed accepted fixedgap transfer, entire canonical affine subchart survives k0 forever.

Let the true original seven vertex potentials have signs σ_i∈{−1,+1}. These are honest functions of the graphic phase on any true logical or physical odd chart extending these old edge relations. Write edge character χ_ij=σ_i σ_j. Define the true quadratic sign total

       R = (Σ_(i=1..7) σ_i)^2
         = 7 + 2 Σ_(1≤i<j≤7) χ_ij.                             (3)

Importantly this only uses actual original K7 edge normals, every one actual material (including within original payload scope). No need explicitly acquire individual vertex sign variables for the automatic algorithm: they give a proof of identities in the measured true chart. Because Fano triples cover every pair exactly once, sum their actual defect indicators q_F using (1) or true edge signs:

       4 Σ_(r∈F) q_r = 7 + Σ_(ij) χ_ij,
       hence R+7 = 8 Σ_(r∈F) q_r.                               (4)

This is an identity for every true odd phase. On a formal derived-character assignment satisfying actual translated target s=0, it gives formal R=−7, which need NOT be square because current assignment may be an affine combination of true phases. Indeed k0 hull accepted such unphysical formal value. Need additional consequences.

## 3. Quadratic translated target yields integer contradiction mod3 with k=1

For k=1, S contains zero and every original material's actual normal (in a recharted affine phase, shift by its homogeneous normal, multiply by the known sign when needed). In particular contains shifts by every actual old edge character of K7. Thus for each Fano q_r, impose both q_r=0 and q_r χ_ij=0 in the actual expanded character equations (2), with fixed scalar sign if needed after rechart. Multiplying (4) by R=7+2Σχ_ij expands a linear combination of exactly these equations:

       formal R(R+7) = 8 Σ_(r∈F) (7 q_r +2 Σ_(ij) q_r χ_ij)
                      = 0.                                   (5)

Here and below a polynomial in characters is interpreted after character multiplication and aggregation as an affine LINEAR function of the actual derived dictionary values; we do not multiply formal numerical R's and assume product evaluation. Let R2 denote that expanded linear form of R² (all products of two actual edge characters use normals sum, thus in T'). Eq.(5) reads R2+7R=0. Together R=−7 from (4) gives R2=49.

On every true phase, R is the integer square of an odd sum of seven signs, so R modulo three belongs to {0,1}. Therefore

       R²−R ≡0 (mod3)

for every TRUE word. The expanded linear form R2−R has integer coefficients on the actual derived character coordinates. On the INTEGER AFFINE hull of all true words, this congruence remains valid, since all coefficients in the affine combination are integers summing one and the true congruence is zero. But the translated targets forced

       formal R2−R=49+7=56 ≡2 (mod3),

contradiction. Hence already the k=1 character-expanded integer target intersection is EMPTY. No branching or iterative rank drop needed on this strict fixed-point family.

Even more transparent exact coefficient computation. Write S0=Σ_edges χ_e. Then using χ_e²=1 as true character product,

       R²−R = 42+26 S0 +4 S0².

In S0² the 21 self-pairs give constant21. Among unordered distinct edge pairs, those sharing one vertex have sum-character another edge uv; for each uv exactly five choices of common vertex, hence coefficient 2·5 to S0. Disjoint edge pairs have sum-character supported on four old vertices U; for each U exactly three disjoint edge pairings, hence coefficient 2·3. Therefore the exact expanded normal-character identity is

       R²−R = 126 +66 Σ_edges χ_e +24 Σ_(|U|=4) χ_U.             (6)

χ_U=∏_(i∈U) σ_i is an actual derived form (sum of any of the three disjoint edge pairs on U, equal in true measured graphic normal span). All three coefficients divisible by 3. So for this specific strict control, every ordinary integer assignment to the correctly aggregated derived character dictionary already makes (6) zero modulo3. The translated constraints have an outright modular inconsistency, whether or not using the stronger full integer HNF lattice. This is an honest stronger **translation** control, not a claim ordinary integer prolongation necessarily loses to HNF here. Affine phase restrictions may alias derived forms or introduce fixed character signs; (6) still has all coefficients divisible by3 after substitution/aggregation.

## 4. Independent purely rational depth-three certificate

For any true signs, Σσ_i is an odd integer from −7 to7. Thus

       R∈{1,9,25,49},
       P(R)=(R−1)(R−9)(R−25)(R−49)=0                           (7)

identically as a function of the true phase. Define cubic polynomial H by Euclidean division

       P(X)−P(−7)=(X+7) H(X),

with integer coefficients (monic linear divisor). P(−7)=(-8)(-16)(-32)(-56)=229376 ≠0. In the group algebra of binary characters, every term in H(R) has support a sum of at most three original edge normals, by (3); every term in P(R) has at most four. If all k=3 shifts included, actual translated Fano constraints q_r χ_s=0 imply, by expanding the degree-three H(R) in characters and taking the corresponding linear combinations,

       (R+7) H(R)=8 Σ_F q_r H(R)=0                             (8)

as a linear functional on the actual expanded character coordinates. Equation (7) is an identical zero function on all actual phases; after character aggregation its constant/coefficients are zero by true character linear independence (or it certainly remains zero on the entire rational affine hull of true character words). The group-algebra identity linking (7) and (8) holds with exactly the same actual derived dictionary and affine offsets. It says −P(−7)=0, impossible over Q. Thus k3 also gives a rational algebraic consequence certificate, independently of integer mod3 proof, but larger translation depth than necessary for the integer method here. This is a conventional polynomial-calculus style argument, no novelty claim for multiplying polynomials.

## 5. Actual growing physical/base and accepted log-girth scope

The Fano-fan chain, all actual row IDs, degree≤6, and ordinary 21× connected proper square cubic occurrence-cloud with N0=672s are exactly as previous mother. Arbitrary legal actual D≥N0/3024 by true logical failure and actual cloud majority charge. On EVERY actual physical odd word, each logical clone cloud has uniform homogeneous eval (actual row-XOR equality), and true payload logical chart exactly graphic as proved. For each original K7 material choose ANY actual singleton clone normal in that cloud, and for each of its seven Fano triangles choose ANY one actual payload copy; their q are exactly the logical q in every true physical chart phase. This is a proof that the full mechanical k1 bank contains the necessary actual equations/derived labels: the algorithm need NOT be supplied Fano module IDs, choose those copies, or recognize the graph. It loops over all actual original material normals and row IDs. The derived dictionary uses actual vector addition, so all identities (3)–(6) hold on every true physical phase including arbitrary private modes (do not pin private bits). Their translated linear combination excludes every possible point of its target integer affine lattice. It therefore rejects the actual growing physical fixed-gap base already at k1, while k0 iterative saturation was shown to retain its whole growing canonical affine subchart.

On an accepted exact-repeat typed log-girth lift of this base, all true odd words repeat true base modes; normal identifications and logical graphic relations therefore remain exact, actual typed row copies have identical true q functions. The same argument applies directly to the full raw measured chart after arbitrary allowed same-pool switches, with actual automatic one-label shifts. Need exact kernel repetition for this proof of raw rejection; girth alone or merely preservation of a repeated subchart does not imply all true phases obey the identities. Gap guarantee needs the separate inherited joint-good allword/legality transfer event, not exact rank alone. No new raw lift. 

This is a nonlocal certificate beyond ordinary integer target saturation, with strict same-family recovery, polynomial for k1 and measured depth general. It does not produce arbitrary near words or solve unrestricted NP; for any fixed chosen depth there may be stronger obstructions, not addressed by this proof. 
