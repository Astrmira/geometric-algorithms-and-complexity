module

public import EpsNetsAnalysis.Transversals.Proof19.IntegerModels

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

/-- 一套点集、同一阶数，无自环单源与全图同时取得间隙。 -/
def Gap (N t b e : ℕ) (α : ℝ) : Prop :=
  ∃ (V : Type) (_ : Fintype V) (_ : DecidableEq V)
    (d : ℕ) (x : V → Space d) (s : V),
    Fintype.card V = N ∧ d ≤ b ∧ Whole x (cap N e) ∧
    Witness (source x s) t α ∧ Witness (graph x) t α

theorem gap_ratio {q n o g r a f : ℝ} (v : 0 < q) (p : 0 < r) (l : 32*q ≤ n)
    (s : 10*q*a^2 ≤ r*n) (u : n/2 < o) (b : r*(o+1) ≤ g)
    (w : f ≤ a^2+r+r*(n/q+1)) :
    (5*q/12)*f < g := by
  apply lt_of_le_of_lt (mul_le_mul_of_nonneg_left w (by positivity)) _
  apply lt_of_lt_of_le _ b
  field_simp
  nlinarith [mul_le_mul_of_nonneg_left l p.le,mul_lt_mul_of_pos_left u p]

theorem single_ratio {q n o f : ℝ} (v : 0 < q) (l : 32*q ≤ n)
    (u : n/2 < o) (w : f ≤ n/q+1) :
    (5*q/12)*f < o+1 := by
  apply lt_of_le_of_lt (mul_le_mul_of_nonneg_left w (by positivity)) _
  field_simp
  linarith

end
end EpsNets3D.Transversals.Hard.Rate
