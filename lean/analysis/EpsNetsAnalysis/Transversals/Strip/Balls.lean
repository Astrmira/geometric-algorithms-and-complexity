module

public import EpsNetsAnalysis.Transversals.Strip.Optimal
public import Mathlib.Analysis.InnerProductSpace.PiL2

@[expose] public section

namespace EpsNets3D.Transversals.Strip
noncomputable section
open scoped Classical
open Finset

abbrev Space := EuclideanSpace ℝ (Fin 3)
abbrev Row := Space × ℝ × ℝ

def scaled (x : Fin 6 → Space) (c : Fin 9 → Space) (r a : Fin 9 → ℝ)
    (b : Fin 6 → ℝ) (i : Fin 9) (j : Fin 6) : ℝ :=
  a i * (‖x j-c i‖^2-(r i)^2) * b j

def functional (c : Space) (r a : ℝ) : Row →ₗ[ℝ] ℝ where
  toFun z := a * (z.2.1 - 2*inner ℝ z.1 c + (‖c‖^2-r^2)*z.2.2)
  map_add' u v := by
    simp only [Prod.fst_add,Prod.snd_add,inner_add_left]
    ring
  map_smul' u v := by
    simp only [Prod.smul_fst,Prod.smul_snd,real_inner_smul_left,smul_eq_mul,
      RingHom.id_apply]
    ring

theorem common_sites (x : Fin 6 → Space) (c : Fin 9 → Space) (r a : Fin 9 → ℝ)
    (b : Fin 6 → ℝ) : Low (scaled x c r a b) := by
  let z (j : Fin 6) : Row := b j • (x j,‖x j‖^2,(1:ℝ))
  have n : ¬ LinearIndependent ℝ z := by
    intro t
    have u := t.fintype_card_le_finrank
    simp [Row,Space,Module.finrank_prod] at u
  obtain ⟨w,t,j,k⟩ := Fintype.not_linearIndependent_iff.mp n
  refine ⟨w,fun h => k (congrFun h j),fun i => ?_⟩
  have e := congrArg (functional (c i) (r i) (a i)) t
  rw [map_sum,map_zero] at e
  unfold times
  refine Eq.trans (sum_congr rfl ?_) e
  intro j _
  rw [map_smul,smul_eq_mul]
  unfold z
  rw [map_smul,smul_eq_mul]
  change a i * (‖x j-c i‖^2-(r i)^2) * b j * w j =
    w j * (b j * (a i * (‖x j‖^2 - 2*inner ℝ (x j) (c i) + (‖c i‖^2-(r i)^2)*1)))
  rw [norm_sub_sq_real]
  ring

theorem ball_error {W δ : ℝ} (p : 0 < W) (q : W ≤ 1)
    (x : Fin 6 → Space) (c : Fin 9 → Space) (r a : Fin 9 → ℝ) (b : Fin 6 → ℝ)
    (h : ∀ i j, |((Y j : ℝ)-(slope i : ℝ)*X j-offset i)^2-W^2 -
      a i * (‖x j-c i‖^2-(r i)^2) * b j| ≤ δ) :
    1/4 ≤ δ := by
  apply lower (u := W^2) (sq_nonneg _) (by nlinarith) (common_sites x c r a b)
  intro i j
  rw [strip_formula]
  exact h i j

end
end EpsNets3D.Transversals.Strip
