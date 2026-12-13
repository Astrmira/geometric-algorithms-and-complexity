module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Perturb
public import EpsNetsAnalysis.Transversals.Circle.Sharp

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

theorem boundary (h : ‖u‖ = 1) (e : u ≠ v) : cost u v < 0 := by
  rw [cost,h]
  have a := norm_sub_sq_real u v
  rw [h] at a
  linarith [sq_pos_of_pos (norm_sub_pos_iff.mpr e)]

omit [InnerProductSpace ℝ H] in
theorem beyond (h : 1 < ‖u‖) : u ≠ 0 := norm_pos_iff.mp (by linarith)
theorem exterior (h : 1 < ‖u‖) : disk (pole u) := by
  rw [disk,pole,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity),←div_eq_inv_mul,
    div_lt_iff₀ (sq_pos_of_pos (by linarith : 0 < ‖u‖))]
  nlinarith

theorem cap_cost (h : u ≠ 0) (v : H) :
    cost (pole u) v = (2*inner ℝ u v - (1+‖v‖^2))/‖u‖^2 := by
  have t := norm_pos_iff.mpr h
  rw [cost,pole,real_inner_smul_left,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity)]
  field_simp

theorem cap_sign (h : 1 < ‖u‖) (t : ‖v‖=1) :
    (0 < cost (pole u) v ↔ 1 < inner ℝ u v) ∧ (cost (pole u) v < 0 ↔ inner ℝ u v < 1) := by
  have a := sq_pos_of_pos (by linarith : 0 < ‖u‖)
  rw [cap_cost (beyond h),t]
  constructor
  · rw [lt_div_iff₀ a];constructor <;> intro g <;> linarith
  rw [div_lt_iff₀ a];constructor <;> intro g <;> linarith

theorem exterior_cost (h : 1 < ‖u‖) (t : 1 < ‖v‖) :
    cost (pole u) (pole v) = (2*inner ℝ u v-(‖v‖^2+1))/(‖u‖^2*‖v‖^2) := by
  have a : 0 < ‖u‖ := by linarith
  have b : 0 < ‖v‖ := by linarith
  rw [cap_cost (beyond h),pole,real_inner_smul_right,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity)]
  field_simp

theorem exterior_hit (h : 1 < ‖u‖) (t : 1 < ‖v‖) :
    0 < cost (pole u) (pole v) ↔ ‖v‖^2+1 < 2*inner ℝ u v := by
  rw [exterior_cost h t,lt_div_iff₀ (by positivity),zero_mul,sub_pos]

theorem exterior_miss (h : 1 < ‖u‖) (t : 1 < ‖v‖) :
    cost (pole u) (pole v) < 0 ↔ 2*inner ℝ u v < ‖v‖^2+1 := by
  rw [exterior_cost h t,div_lt_iff₀ (by positivity),zero_mul,sub_neg]

theorem unbounded (n : ℕ) [NeZero n] : ∃ f : Fin n → ℝ × Space 2, Configuration f ∧
    compare (source _) f = Eq ∧ opt (compare (source _) f) = n := by
  obtain ⟨a,b⟩ := Circle.polygon_round n
  obtain ⟨f,g⟩ := perturb (x:=Circle.polygon n) (fun i => norm_pos_iff.mp (by rw [b];norm_num))
    a (fun i => (b i).le)
  have e : compare (source _) f = Eq := by
    funext i j
    by_cases h : i=j
    · subst j;exact propext (iff_of_true (g.toConfiguration.self i) rfl)
    exact propext (iff_of_false (g.no i j (boundary (b i) (a.ne h))) h)
  refine ⟨f,g.toConfiguration,e,?_⟩
  rw [e]
  obtain ⟨S,t,v⟩ := (show Solvable (Eq (α:=Fin n)) from fun i => ⟨i,rfl⟩).attains
  have y : S=univ := eq_univ_of_forall (fun i => by
    obtain ⟨j,w,rfl⟩ := t i
    exact w)
  rw [←v,y,card_univ,Fintype.card_fin]

end
end EpsNets3D.Transversals.Hyp
