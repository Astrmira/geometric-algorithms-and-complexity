module

public import EpsNetsAnalysis.Transversals.Proof19.CurveGuard
public import EpsNetsAnalysis.Transversals.Navigation.Sweep
public import EpsNetsAnalysis.Transversals.Rank.Budget
public import EpsNetsAnalysis.Transversals.Rank.Value

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Curve
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I]

theorem decision {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    [FiniteDimensional ℝ H] {x : I → H} (a : Valid x) (B : ℕ) (c : Bool) :
    (∃ E, WithBudget (Eucl x) (kiss H) B c E) ↔ opt (Eucl x) ≤ B := by
  constructor
  · intro e
    by_contra! b
    exact Rank.refute b (b.trans_le a.kissing) c e
  intro h
  obtain ⟨S,w,z⟩ := a.solvable.attains
  refine ⟨point S,feasible_point w _ _,local_point _ _ ?_⟩
  rw [budget_apply,sub_nonneg,z]
  exact_mod_cast h

theorem with_guard {q ε n d o : ℝ} (u : 0 < q) (v : 0 < d)
    (b : 2*q < ε*d) (s : d*q ≤ n) (z : d*n < n+d*o) :
    (q-ε)*(n/q+1) < o+1 := by
  have a : 0 < n := lt_of_lt_of_le (by positivity) s
  have c : 0 < ε := pos_of_mul_pos_left (by linarith : 0 < ε*d) v.le
  have p := mul_lt_mul_of_pos_right z u
  have r := mul_lt_mul_of_pos_right b a
  have l := mul_le_mul_of_nonneg_right s u.le
  apply lt_of_mul_lt_mul_left _ (show 0 ≤ d*q by positivity)
  field_simp
  nlinarith [show 0 ≤ ε*d*q by positivity, show 0 ≤ d*q by positivity]

end
end EpsNets3D.Transversals.Hard.Curve
