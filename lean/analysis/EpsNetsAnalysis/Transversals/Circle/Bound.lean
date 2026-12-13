module

public import EpsNetsAnalysis.Transversals.Circle.Previous
public import EpsNetsAnalysis.Transversals.Circle.Share

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable [Fintype I] {x : I → ℝ}

variable [Nonempty I]

theorem rounding (a : Chart p) (h : Feasible (ringCover p) x) :
    (opt (ringCover p):ℝ) < (∑ i,x i) + 1 := by
  by_cases l : 1 < opt (ringCover p)
  · obtain ⟨T⟩ := jumps a l
    obtain ⟨S,r,e⟩ := track T
    have b := e.fewer (show opt (ringCover p)-1 < opt (ringCover p) by omega)
    have v : ((opt (ringCover p)-1:ℕ):ℝ)*r < (S.card:ℝ) := by exact_mod_cast b
    rw [Nat.cast_sub l.le,Nat.cast_one] at v
    have c := lt_of_mul_lt_mul_right (v.trans_le (e.fractional h)) (Nat.cast_nonneg _)
    linarith
  have w : (opt (ringCover p):ℝ) ≤ 1 := by exact_mod_cast (le_of_not_gt l)
  linarith [h.total]

theorem triple (a : Chart p) (g : Function.Injective p) (h : Feasible (ringCover p) x)
    (m : opt (ringCover p) = 3) : 7 ≤ 3*∑ i,x i := by
  obtain ⟨T⟩ := jumps a (by omega)
  obtain ⟨S,r,e⟩ := track T
  have l : (7:ℝ)*r ≤ (3:ℝ)*S.card := by exact_mod_cast e.three g m
  apply le_of_mul_le_mul_right _ (show (0:ℝ) < r by exact_mod_cast e.pos)
  linarith [e.fractional h]

theorem circle_bound (a : Chart p) (g : Function.Injective p) :
    gap (ringCover p) < 4/3 ∧ (opt (ringCover p) = 3 → gap (ringCover p) ≤ 9/7) := by
  obtain ⟨x,h,r⟩ := (all p).optimal
  have e := h.total
  have v : 0 < ∑ i,x i := by linarith
  rw [gap,←r,div_lt_iff₀ v,div_le_iff₀ v]
  by_cases t : opt (ringCover p) = 3
  · have u := triple a g h t
    rw [t]
    push_cast
    constructor <;> intros <;> linarith
  refine ⟨?_,fun w => (t w).elim⟩
  by_cases l : 4 ≤ opt (ringCover p)
  · have y : (4:ℝ) ≤ opt (ringCover p) := by exact_mod_cast l
    linarith [rounding a h]
  have u : (opt (ringCover p):ℝ) ≤ 2 := by exact_mod_cast (show opt (ringCover p) ≤ 2 by omega)
  by_cases y : ∑ i, x i < 2
  · have z : (opt (ringCover p):ℝ) ≤ 1 := by exact_mod_cast (share h y).single a
    linarith
  linarith

end
end EpsNets3D.Transversals.Circle
