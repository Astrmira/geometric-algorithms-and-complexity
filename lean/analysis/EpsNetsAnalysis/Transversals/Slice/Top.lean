module

public import EpsNetsAnalysis.Transversals.Slice.Segment

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {S : Finset I} {f g : I → ℝ}

theorem interpolate (A : Curve) (l u : ℝ) :
    A.rad u = 35*A.rad l - 160*A.rad (l+(u-l)/8) + 280*A.rad (l+2*(u-l)/8)
      - 224*A.rad (l+3*(u-l)/8) + 70*A.rad (l+4*(u-l)/8) := by
  unfold Curve.rad
  ring

omit [Fintype I] [DecidableEq I] in
theorem Segment.top_bound (p : Segment A f g S l u) (m : (l+u)/2 ≤ y) (t : y ≤ u) :
    A.rad u ≤ 512*A.rad y := by
  have v := p.ord
  have a (x) (z : l ≤ x) (j : x ≤ y) := p.rise (show x ∈ Set.Icc l u from ⟨z,j.trans t⟩)
    (show y ∈ Set.Icc l u from ⟨by linarith,t⟩) j
  have b (x) (z : l ≤ x) (j : x ≤ u) := p.positive (show x ∈ Set.Icc l u from ⟨z,j⟩)
  linarith only [interpolate A l u,b y (by linarith) t,a l le_rfl (by linarith),
    b (l+(u-l)/8) (by linarith) (by linarith),
    a (l+2*(u-l)/8) (by linarith) (by linarith),
    b (l+3*(u-l)/8) (by linarith) (by linarith),
    a (l+4*(u-l)/8) (by linarith) (by linarith)]

omit [Fintype I] [DecidableEq I] in
theorem Segment.wide (p : Segment A f g S l u) (v : y ∈ Set.Icc l u)
    (h : A.rad u ≤ 512*A.rad y) (b : 32*r ≤ √(A.rad u)) : r < √(A.rad y) := by
  have e := p.positive v
  have a := p.positive (Set.right_mem_Icc.mpr p.ord)
  have q : √(A.rad u) < 32*√(A.rad y) := by
    rw [←sq_lt_sq₀ (sqrt_nonneg _) (by positivity),mul_pow,sq_sqrt a.le,sq_sqrt e.le]
    linarith
  linarith


end
end EpsNets3D.Transversals.Slice
