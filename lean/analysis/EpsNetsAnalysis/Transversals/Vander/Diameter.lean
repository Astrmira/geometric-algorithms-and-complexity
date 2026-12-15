module

public import EpsNetsAnalysis.Transversals.Vander.Clock
public import EpsNetsAnalysis.Transversals.PowerSlice.Chart

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}


def Spread (U : Finset I) (V : I → ℝ) (D : ℕ) :=
  ∀ p ∈ U,∀ q ∈ U,∀ r ∈ U,∀ s ∈ U,V q < V p → V s < V r →
    log (V p-V q)-log (V r-V s) < (2:ℝ)^D

theorem Spread.sub {T : Finset I} (a : Spread U V D) (r : T ⊆ U) : Spread T V D :=
  fun _ d _ e _ f _ g => a _ (r d) _ (r e) _ (r f) _ (r g)

theorem Spread.reflect (a : Spread U V D) : Spread U (fun p => -V p) D := by
  intro p d q e r f s g h k
  simp only [neg_lt_neg_iff,neg_sub_neg] at *
  exact a _ e _ d _ g _ f h k

def axis (n i j : ℕ) (V : I → ℝ) (o : ℝ) (x : I) := warp n i j (o-V x)

theorem monotone (e : 0 < n) (h : 0 < slope i j) (m : V q < o) (w : V p ≤ V q) :
    axis n i j V o p ≤ axis n i j V o q := by
  unfold axis warp
  exact mul_le_mul_of_nonpos_left
    (log_le_log (sub_pos.mpr m) (sub_le_sub_left w o)) (neg_nonpos.mpr (pace_pos h e).le)

theorem diameter (a : Spread U V D) (h : Thick b n) (t : i ≤ b) (e : 0 < j)
    (z : p ∈ U) (s : A ⊆ U) (v : ∀ x ∈ A,V x < V p) :
    Diameter A (axis n i j V (V p)) D := by
  intro x l y r
  have d := a _ z _ (s r) _ z _ (s l) (v _ r) (v _ l)
  have q := speed h i j t e
  have w : 0 ≤ pace n i j := by
    have := log_two
    unfold pace slope
    positivity
  unfold axis warp
  have u : 0 < (2:ℝ)^D := by positivity
  rcases w.eq_or_lt with y|y
  · rw [←y];simp [u]
  linarith only [mul_lt_mul_of_pos_left d y,mul_le_of_le_one_left u.le q]

end
end EpsNets3D.Transversals.Vander
