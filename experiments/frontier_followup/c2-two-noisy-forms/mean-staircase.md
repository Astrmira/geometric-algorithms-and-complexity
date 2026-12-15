# Sharp linear-net thresholds for mean Darboux residuals and singular values

This transfers the **linear** thresholds of the
[pointwise staircase](rank-staircase.md) to average errors, not its
constant-cost thresholds or full superlinear classification.
Use N labels on S³, affine tests of spatial norm ≤1 and absolute
margin ≥γ everywhere (0<γ≤1), and minimum strong-net size τ at
threshold N/R, R≥2. For m orthonormal quadratic restrictions as
there, set δ_i to the largest of their absolute residuals at site i.
Let M_q=(Σ_i δ_i^q/N)^(1/q), q>0. The equations may move.

| m | α | index 15−m |
|---|---|---|
| 2 | 3 | 13 |
| 3–7 | 2 | 12–8 |
| 8–9 | 3/2 | 7–6 |
| 10–12 | 1 | 5–3 |
| 13 | 1/2 | 2 |

**Theorem.** With α from the table, for every fixed q>1/α,

    τ ≤ C_q min{ N, R log(2R), R [1 + M_q^(1/α)/γ] }.              (1)

For each such q, a nonnegative budget M_q≤b(γ) guarantees τ=O(R)
uniformly **if and only if** b(γ)=O(γ^α) near zero. Thus for
2≤m≤12 the **normalized singular value s_(15−m)** has the same
sharp budget threshold γ^α, with no √log R loss. Singular values
are those of the 14-column evaluation matrix in an orthonormal
basis, divided by √N and padded with zeros. This sharpness concerns
uniform guarantees, not necessity on individual inputs.

At the critical moment q=1/α we prove the weaker estimate

    τ ≤ C R [ 1 + (M_q^q/γ) log(2+log(2R)) ].                       (2)

In particular for m=13,

    τ ≤ C R [ 1 + (s₂²/γ) log(2+log(2R)) ].

This replaces the log in [rank-staircase §7](rank-staircase.md)
by a double log. We do **not** decide here whether s₂=O(√γ)
already suffices. The fixed q>2 thresholds for m=13 are covered
by (1). The coefficient convention, signs and lack of bit-length
conditions are exactly those of the pointwise result.

## 1. A scale-uniform payment

For a group of n labels with δ_i≤ρ^α, ρ≥γ, and an arbitrary
absolute threshold k>0, the cost for the original γ-margin
tests is at most

    C (ρ/γ) n/k.                                                     (3)

Take no labels if k>n. For ρ>1 this follows by splitting a width-one
slab into O(ρ/γ) parallel slabs. More generally, a width O(ρ) slab
costs (3): round normal offsets in intervals of length <γ/2, then
use [3D halfspace nets](https://arxiv.org/abs/1410.3154) on each
parallel flat at threshold k divided by the number of intervals.
Absolute thresholds ensure additive rounding does not cost extra
on tiny groups. From now on take ρ≤1.

* m=2 is [cubic-moments §1](cubic-moments.md).
* For m=3–7 use the first three equations and
  [rank-staircase §§1–2](rank-staircase.md). For m=8–9 use eight
  equations and its §§1,3. At residual scale ρ^α their geometric
  proofs cover by boundedly many width O(ρ) slabs and variable
  osculating-slab pieces of [uniform-three §1](uniform-three.md)
  at scale ρ. The contradiction in those proofs is to escape from
  precisely these pieces: after the pivot and gradient checks the
  graph rule supplies a variable piece. No ordinary curve, line
  family or other payment class is needed. For each variable piece
  the uncertain components, ordered runs and number of tiles met
  per test are bounded independently of ρ/γ: the proof there uses
  the tube tolerance and relative jets at ρ, not the absolute score
  margin on the labels. Each tile has width O(ρ) about a fixed
  3-flat, so only the payment on a tile changes, to (3). Sum these
  at a fixed fraction of k using the sum of tile occupancies n.
* For m≥10 the affine intersection in rank-staircase §5 gives
  a width O(ρ) slab for α=1. With m=13 it gives diameter
  O(√ρ) at α=1/2, hence a width O(ρ) slab by sphere tangency.
  These arguments apply for ρ sufficiently small; otherwise the
  whole sphere already lies in a width O(ρ) slab.

Thus in all cases only a **one-dimensional** translation mesh
is charged when the margin decreases. Increasing the assumed test
margin to ρ without changing the tests would not justify (3).

## 2. Cost of the layers, including the borderline

For (1) put ρ₀=max(γ,M_q^(1/α)), ρ_j=2^j ρ₀. Use group 0 for
δ_i≤ρ₀^α, then group j≥1 for ρ_{j−1}^α<δ_i≤ρ_j^α. Its fractional
size f_j satisfies f_j≤2^(−αq(j−1)) for j≥1. Assign the absolute
threshold (N/R)(1−2^(−a))2^(−aj) with a=(αq−1)/2>0. These sum
to N/R. By (3) the cost divided by Rρ₀/γ is bounded by a constant
times 1+Σ_{j≥1} 2^((1+a)j−αq(j−1)), which is finite. Taking
all labels or applying the ordinary VC theorem gives the other
bounds.

For (2) instead start at ρ₀=γ. Let J=⌈log₂ log(2R)⌉≥1.
Give group 0 one third of N/R, give groups 1,…,J each 1/(3J)
of N/R, and give the pooled remainder one third of N/R. The key
is the actual moment identity bound, not J separate tail bounds:

    Σ_{j≥1} 2^j f_j ≤ 2 M_q^q / γ,         q=1/α.

Indeed a label in group j has δ_i^q>2^(j−1)γ. The first J
positive-index groups cost O(R J M_q^q/γ) by (3). The remainder
has fractional size ≤M_q^q/(2^J γ), so its ordinary VC cost
is O(R M_q^q/γ). This proves (2), including the case of a zero
moment.

## 3. Reverse direction and spectral transfer

Each pointwise lower example violating a budget larger than
O(γ^α) from [the fixed scroll](guarded-scroll.md) or
[rank-staircase §6](rank-staircase.md) also violates a proposed
linear guarantee for M_q≤b(γ), since M_q≤max_i δ_i. Here and
below a budget larger than O means simply failure of that big-O
condition, even on a sparse sequence of margins. The upper guarantee
away from zero follows from a fixed mesh.

The last m right singular vectors give M₂²≤m s_(15−m)².
Conversely a pointwise bound δ on m orthonormal restrictions gives
s_(15−m)≤√m δ by restricting to their span in the min-max formula.
Use the lower examples with budget b(γ)/√m. Together with (1) at
q=2 when 2≤m≤12 this proves the sharp spectral thresholds; for
m=13 the same lower necessity holds but (2) leaves the stated gap.

Run `python3 -B mean_staircase.py | diff -u MEAN-STAIRCASE-CHECK.txt -`
for finite checks of the budget calculations. They do not verify
the underlying geometric cover proofs.
