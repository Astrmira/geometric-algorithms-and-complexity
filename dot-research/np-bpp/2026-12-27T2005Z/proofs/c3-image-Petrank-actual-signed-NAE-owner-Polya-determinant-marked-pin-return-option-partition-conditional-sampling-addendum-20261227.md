# Exact single-marked owner pin partition by determinant terminal-return comparison

2026-12-27. Continuation of the actual signed NAE owner Pólya determinant theorem. Under a measured additional signability family it computes the **exact truth/witness partition conditioned on one owner bit** by comparing selected fixed-terminal option contributions with an artificial return edge. The count difference separates real path-label compatibility without incorrectly using an arbitrary path's auxiliary signing or guessing a phase. This provides exact conditional sampling on the same true model, not just the earlier one-pin decision. No generic return graph signability or simultaneous-many-pin theorem.

## 1. Actual law and signing hypotheses

Use the preceding actual owner policy partition. Each region/factor has distinct actual owner root x_i and options:
- ordinary witness e:i->j, nonnegative rational w_e, actual XOR c_e;
- terminal witness to actual nonowner root v, weight w, equation x_i=x_v XOR c;
- paid option of symmetric weight λ_i, allowing free owner bit, or asymmetric phase weights λ_i,0 and λ_i,1 represented as two separate fixed-bit paid terminal options with those weights.

Real nonowner root values may be fixed (e.g. matched external providers) or free; in the latter case the full partition counts both bits independently and all attached terminal witnesses adapt. For any fixed weighted policy the determinant proof counts its true assignments: path trees enforce actual XOR; a physically even cycle contributes two phases, inconsistent odd zero; fixed terminal fixes its tree, free nonowner bit has its own phase (possibly shared by several terminal-tree components), symmetric paid root has one free phase. Phase-dependent paid fixed-bit options count individually; all weights independent of other assigned bits. Keep actual terminal IDs, signs and owner root positions.

Let Z be the true (possibly sum over free nonowners) witness partition. Base ordinary owner graph support assumed verified Pólya signable (every directed simple cycle can be assigned auxiliary sign product−1), so Z computed exactly by preceding determinant. Primary constructive signing: Robertson, Seymour, Thomas, "Permanents, Pfaffian orientations, and even directed circuits", Annals of Mathematics 150 (1999), 929--975, https://arxiv.org/pdf/math/9911268 (Algorithm 9.7 and §1.1), or joint McCuaig et al. STOC1997 constructive abstract https://thomas.math.gatech.edu/PAP/permstoc.pdf . For any such graph the preceding exact sign derivation from a Pólya matrix and cycle determinant applies. We will need signing on PARTICULAR restricted return graphs, not merely base. These can be tested by the same polynomial backend; failure of any necessary test means this counting method UNKNOWN, not a source NO or contradiction.

Fix a marked actual owner variable x_s and requested bit b. Want exact

  Z_b = weighted sum of all true witness/paid policies and compatible actual bits with x_s=b.

The pin not imposed physically by modifying a root's true NAE factor; it is a query on the original partition. Define imbalance I_b=Z_b−Z_(1−b), so Z_b=(Z+I_b)/2. We compute I_b without counting arbitrary original path monodromies of the auxiliary τ.

## 2. Partition contributions of a singled fixed terminal option

Call an option FIXED terminal when choosing it fixes its owner bit to a known b_t. This includes actual witness to a fixed nonowner root value x_v via b_t=x_v XOR c, and a phase-dependent paid option corresponding to fixed owner bit b_t with its actual weight λ_t,b_t. A genuinely free nonowner-terminal witness does NOT fix owner bit globally; a symmetric paid token can be left free (or equivalently split into two equal-weight fixed-bit options). Either treatment yields correct sum. Enumerate all actual fixed terminal options ℓ=(t,b_t,w_ℓ), retaining physical option labels and weights, even if two options at same owner have identical consequences. Skip weight0; no need count it. The base model may have arbitrary actual owner overlap through witness graph; component structure refers to selected functional policy only.

For each such ℓ restrict row t so its SOLE allowed option is ℓ, of its actual weight; all other rows unchanged. Let Z_ℓ^T be true partition of this model. Its support is an arc-deletion subgraph of base, so inherited signing gives exact determinant (times2 per globally free nonowner root as before). In the original model, the policy subsets using each particular terminal option ℓ are disjoint for fixed t, and across t models may overlap as multiple choices in one policy, which will be correctly handled by the path-local cancellation below. This is not an attempt simply to sum terminal partitions.

If s=t, every word in this restricted model has x_s=b_t. Its imbalance contribution is exactly

  Δ_ℓ = +Z_ℓ^T if b=b_t, and −Z_ℓ^T otherwise.

No artificial self-loop needed.

If s!=t, in a NEW counting-only model replace the sole option ℓ of t by a single ordinary RETURN option t->s of weight w_ℓ and physical XOR label

  c_return=b XOR b_t.

This is an artificial dependency equation between two real owner bits for a counting comparison; it need not be a physical opposite-literal option of t, and is NOT added to the original source. Its row t has no other options. All other rows identical. Let Z_ℓ^R be the true partition of this return model. It is defined by the general outgoing-XOR model of the prior determinant theorem, so if this actual modified ordinary support is cycle-negative signable, compute Z_ℓ^R by that signing and its determinant. If return arc already existed in original support, original row t was restricted to terminal before adding, so the new row has that one and no parallel ambiguity; signed witness graph support simply includes (t,s). We require only signability of the RESTRICTED return graph (all t outgoing replaced), not of a larger graph that leaves every old t arc alongside the new one; this is a weaker and exactly relevant check. The auxiliary signing of each model may differ because the true partition identity holds independently. Define Δ_ℓ=Z_ℓ^R−Z_ℓ^T.

### Exact policy-by-policy interpretation

There is a bijection between deterministic option selections in terminal-restricted and return-restricted models by replacing only row t's one fixed option. Selected option weights identical (ℓ weight kept), actual other XOR labels same. In terminal-restricted model t is a fixed-bit terminal; its selected functional weak component is a tree of owners pointing toward t, with x_t=b_t. Other components have either their own terminal (fixed/free nonowner/paid root) or a true directed cycle. Any inconsistent odd cycle elsewhere makes both models contribute zero except as explicitly considered (replacing t's terminal cannot remove another existing cycle). For any such old policy, consider whether the actual successor path from marked owner s REACHES t:

- If yes, that path is simple before t; t is terminal, so no old cycle on the path. The old t-component has exactly one assignment to all its owner bits, determined by b_t (conditional on outside roots, which do not affect that tree). The new return edge closes exactly the directed cycle consisting of s-to-t path plus t->s. Along old path actual XOR equals x_s XOR b_t. Its new cycle XOR zero iff x_s XOR b_t XOR (b XOR b_t)=0, i.e. iff old marked bit equaled requested b. Thus the new component has exactly two owner assignments if compatible, zero if incompatible (all incoming trees adapt), while old component had one. All other components unchanged. After identical policy weights, Δ contribution is exactly +old weight-count if old x_s=b and minus if x_s=1−b. This includes path length one and arbitrary actual original signs.

- If no, s belongs to a DIFFERENT selected functional weak component from t (every owner in t's terminal component reaches t). Adding t->s attaches the whole old fixed t-tree to that other component, creates no new cycle (there was no path back to t from s), and changes no other edges. The other component's assignments are unchanged; each of them now determines x_t and its tree uniquely, instead of the old externally fixed b_t tree which also had exactly one assignment. So total count/weight unchanged, Δ contribution ZERO. This remains true if s's component has an even cycle (two phases), another fixed terminal, a free nonowner terminal (for each fixed free-root assignment), or a phase-weighted paid sink in another component; all its weights intact. An old inconsistent other cycle stays inconsistent. The replaced terminal option's weight w_ℓ does not depend on the now changed x_t: it was the coefficient of that fixed terminal (including if phase-specific paid); we carry exactly that coefficient into the artificial return option, so no weight discrepancy.

Thus Δ_ℓ equals the signed imbalance contribution of EXACTLY those original policies whose marked-owner successor path ends at this particular fixed terminal option ℓ. The artificial return may allow different original physical truth words; it is only a counting difference gadget, and the policy pairing proof is why this difference is correct. No assumption of preserving the actual source on each return model.

## 3. Sum of terminal differences and exhaustive phase cases

Every original consistent functional policy places the marked owner in exactly one of:
1. a tree reaching a particular fixed terminal option (actual fixed nonowner root or fixed-bit paid option);
2. a tree reaching a genuinely free nonowner root terminal;
3. a tree reaching a free symmetric paid owner terminal;
4. a tree feeding an even actual cycle, including the marked owner on that cycle.

In case 1 the marked bit determined by actual path XOR and fixed terminal value, so its imbalance is ± its total count. It is included EXACTLY once in the sum over Δ_ℓ: the particular selected terminal option that its path reaches. Other selected fixed terminal options in same policy may exist in different components, but their return difference vanishes by no-reach case, preventing double counting. If same fixed nonowner root used by several terminal options/rows, chosen policy still ends at only its unique sink node t and its own selected option, so exact same accounting. Parallel actual choices retained.

In cases 2--4 the imbalance is zero: the relevant free phase is uniformly free in the counted word family and toggling it swaps x_s while retaining all selected witness/paid weights. A single free nonowner root can supply several distinct terminal-tree components; flipping its actual bit flips all their enforced owner values together but all option weights fixed and none of those components has another fixed terminal/weighted paid phase, so cancellation still exact. An even cycle's two phases and incoming trees similarly flip without changing any weight. For asymmetric paid weights we already split them into two fixed terminal options of their actual phase-specific weights; then case1 counts them correctly, no unjustified uniformity.

Therefore exact

  I_b = sum_(all actual fixed terminal options ℓ) Δ_ℓ,
  Z_b=(Z+sum_ℓ Δ_ℓ)/2.

For genuinely free nonowner roots, each determinant formula contributes the same factor2^f for counting all original free root values, including return models (the removed ℓ was fixed, so does not change the free root set). Policy pairing proof may equivalently be conditioned on each free-root assignment then summed; cancellation in free-terminal case follows by toggling as above. Weights rational, Z_b≥0 by direct true law even though difference terms signed. No independent-signing consistency needed between different return models, each determinant computes its own exact true option partition.

Number of fixed options polynomial in actual input, one base determinant, one restricted-terminal determinant per option, one restricted-return signing/test and determinant per option with s!=t. Exact polynomial time **if all needed restricted return supports are cycle-negative signable**, a measured condition. Weight bits polynomial, integer count factors bounded by actual number of bits/policies. If some Δ return signing fails, no generic interpolation substitute asserted; method UNKNOWN unless other true evaluation. The preceding one-pin SAT algorithm remains exact without these signability assumptions for its scope; this is stronger weighted counting, not required for mere decision.

## 4. Exact sampling conditioned on one owner bit

With all necessary return signings verified, the marked partition oracle above also works after arbitrary deletions/zeroing of option choices used in row-by-row sampling. The original ordinary support only loses arcs; for each remaining fixed terminal option ℓ, its restricted return support after such deletions is a subgraph of the already checked restricted return support for ℓ (row t solely return, other rows subsets), so inherited signing valid. If an option removed its Δ is zero/omitted. If row restrictions already force some bits incompatibly, conditional partition correctly zero by actual count; do not rely on an unconditional determinant.

Given positive exact Z_b, sequentially sample each real row option with its actual conditional pinned-partition mass from this oracle. The masses sum to the current pinned total by actual policy disjoint union (or row multilinearity with pin indicator independent of option expansion). For a fully selected consistent policy with positive restricted pinned count:
- if marked owner reaches a fixed terminal, its determined bit matches pin by positivity; other free phases sampled uniformly;
- if reaches a free terminal or symmetric paid sink, fix that one free anchor bit to satisfy required marked XOR, propagate all trees including other sharing free root;
- if reaches an even cycle, fix one corresponding cycle phase to match marked bit, then propagate;
- all other free phases uniform, asymmetric paid choices already fixed by their sampled options.
This gives the exact weighted policy/word law conditioned on one requested actual owner bit. All original NAE/paid semantics, fixed providers and actual physical private backfill as in base theorem. Exact rational sampling or deterministic positive witness extraction as previously. No method here for simultaneous arbitrary many marked pins (summing one-pin imbalances does not determine joint law), or arbitrary raw source counting.

## 5. Fixed analytic strict sanity example and scope

Take two owners a,b. Each has two possible witness options of weight1: a->b label1 or terminal forcing a0; b->a label1 or terminal forcing b1. This is a legitimate signed NAE3 owner bank: a factor NAE(a,b,t_a) with fixed t_a=1, and b factor NAE(b,a,t_b) with fixed t_b=0, all positive signs and distinct actual terminal roots. Ordinary support2-cycle, choose τ_ab=−1,τ_ba=+1 (cycle product−1). Direct four actual policies (no paid):
- both ordinary: even cycle, two owner assignments 01 and10;
- a ordinary, b terminal1: owner assignment01;
- a terminal0, b ordinary: assignment01;
- both terminals: assignment01.
Total true partition Z=5; pin a=1 count1, imbalance -3. Actual matrix K diag2, offdiag −τ σ: K_ab=−1, K_ba=+1, det5. Restrict fixed terminal at a: row a terminal, two b options both yield owner a0, Z^T=2, Δ_a=−2 for pin a1. Restrict fixed terminal at b: Z^T=2 (both a choices give a0); return b->a label b_desired XOR b_t=1 XOR1=0, row b only this option. If a chooses terminal, merged tree count1; if a ordinary label1, new 2-cycle label XOR1 inconsistent0, so Z^R=1, Δ_b=−1. Return support still same 2-cycle signable, determinant counts 1 as stated. Formula yields (5−2−1)/2=1 exactly. This analytic example uses actual signed NAE with two fixed terminal roots and no parity-path approximation; no raw benchmark. It illustrates need to subtract the terminal contribution and sum path-local differences, not just determinant of arbitrarily pinned row or count all policies reaching any terminal.

Strict scope: a base Pólya signing does not by itself guarantee every needed restricted-return graph signable; checking that is part of the actual marked certificate. No generic such property, multi-pin exact count, arbitrary semantic source parsing, or NP inclusion. Primary RST constructive algorithm and earlier owner determinant theorem credited. Independent audit requested.
