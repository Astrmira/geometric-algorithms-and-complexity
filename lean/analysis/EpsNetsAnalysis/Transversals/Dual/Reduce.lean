module

public import EpsNetsAnalysis.Transversals.Dual.Curtain

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

def equip (V : Type) [Fintype V] [Nonempty V] : Prob.Law V where
  mass _ := (Fintype.card V:ℝ)⁻¹
  nonneg _ := by positivity
  total := by rw [sum_const,card_univ,nsmul_eq_mul,mul_inv_cancel₀ (by positivity)]

omit [Fintype X] in
theorem sh_strict (h : ∀ i x, strictMatch (U i x) (E i) (p x)) (x : X) :
    Shallow.Strict (dualTest ∘ E) (Thin.row U univ x) := by
  refine ⟨pointVec (p x),fun i => ?_⟩
  by_cases g : U i x
  · rw [Shallow.sgn, ite_eq_left (Thin.in_row.mpr ⟨mem_univ _,g⟩),Function.comp_apply,dual_eval]
    exact sub_pos.mpr ((h i x).1 g)
  · rw [Shallow.sgn, ite_eq_right (fun v => g (Thin.in_row.mp v).2),Function.comp_apply,
      LinearMap.neg_apply,dual_eval]
    linarith [(h i x).2 g]

theorem reduce_table [Nonempty V] (h : ∀ i x, strictMatch (U i x) (E i) (p x)) (y : 1 ≤ t) :
    ∃ w : Fin (Shallow.batch 4 t) → V, ∀ x,
      Fintype.card V/t ≤ ((Thin.row U univ x).card:ℝ) →
        Shallow.batch 4 t/(5*t) ≤ ((Thin.row (U ∘ w) univ x).card:ℝ) := by
  have z : (0:ℝ) < t := by linarith
  obtain ⟨w,g⟩ := Shallow.represent le_rfl y (equip V) (Thin.views U univ)
    (A := dualTest ∘ E) (by
      intro S v
      obtain ⟨x,rfl⟩ := Thin.in_views.mp v
      exact sh_strict h x)
  refine ⟨w,fun x b => ?_⟩
  have a : 1/t ≤ Shallow.mass (equip V) (Thin.row U univ x) := by
    rw [Shallow.mass]
    simp only [equip,sum_const,nsmul_eq_mul,←div_eq_mul_inv]
    rw [le_div_iff₀ (by positivity),div_mul_eq_mul_div,one_mul]
    exact b
  have e : Thin.row (U ∘ w) univ x = Shallow.panel w (Thin.row U univ x) := by
    ext i
    simp [Shallow.panel]
  rw [e]
  apply le_trans _ (g _ (Thin.in_views.mpr ⟨x,rfl⟩) a)
  rw [Shallow.beta,←div_div]
  apply div_le_div_of_nonneg_right _ z.le
  nlinarith [(Shallow.delta_bounds y).2,Nat.cast_nonneg (α:=ℝ) (Shallow.batch 4 t)]

end
end EpsNets3D.Transversals.Dual
