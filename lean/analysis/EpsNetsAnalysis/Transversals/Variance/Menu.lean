module

public import EpsNetsAnalysis.Transversals.Variance.Alternative

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {S : Finset (I → ℝ)}

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {w : I → ℝ}

def center (X : I → H) (w : I → ℝ) : H := ∑ i, w i • X i
def radial (X : I → H) (w : I → ℝ) (c : H) : ℝ := ∑ i, w i * ‖X i-c‖^2

theorem Law.moment (a : Law w) (X : I → H) (c : H) :
    radial X w c = (∑ i, w i * ‖X i‖^2) - 2*inner ℝ (center X w) c + ‖c‖^2 := by
  unfold radial center
  simp_rw [norm_sub_sq_real, mul_add, mul_sub, sum_add_distrib, sum_sub_distrib]
  rw [← sum_mul, a.2, one_mul, sum_inner, mul_sum]
  congr 2
  apply sum_congr rfl
  intro i _
  rw [real_inner_smul_left]
  ring

theorem Law.power (a : Law w) (X : I → H) (c : H) (r : ℝ) :
    (∑ i, w i * (r^2-‖X i-c‖^2)) ≤ 0 ↔
    r^2 ≤ ‖center X w-c‖^2 + radial X w (center X w) := by
  simp only [mul_sub,sum_sub_distrib,← sum_mul,a.2,one_mul]
  change r^2 - radial X w c ≤ 0 ↔ _
  rw [a.moment,a.moment,norm_sub_sq_real,real_inner_self_eq_norm_sq]
  constructor <;> intro e <;> linarith

theorem menu_iff {J : Type} (X : I → H) (M : Finset J) (c : J → H) (r : J → ℝ) :
    Disjoint (Positive I) (cone (M.image fun j i => (r j)^2-‖X i-c j‖^2)) ↔
    ∃ w : I → ℝ, Law w ∧ ∀ j ∈ M,
      (r j)^2 ≤ ‖center X w-c j‖^2 + radial X w (center X w) := by
  rw [alternative]
  apply exists_congr
  intro z
  apply and_congr_right
  intro a
  constructor
  · intro h j u
    exact (a.power X (c j) (r j)).mp (h _ (mem_image_of_mem _ u))
  · intro h y u
    obtain ⟨j,p,rfl⟩ := mem_image.mp u
    exact (a.power X (c j) (r j)).mpr (h _ p)

theorem marker_share {g w : Fin 3 → ℝ} (q : Law w) (h : ∑ i, w i*g i ≤ 0)
    (x : 0 < g 0) (y : 0 < g 1) (m : g 2 < 0) :
    min (g 0) (g 1)/(min (g 0) (g 1)-g 2) ≤ w 2 := by
  have e := q.2
  rw [Fin.sum_univ_three] at e h
  apply (div_le_iff₀ (sub_pos.mpr (m.trans (lt_min x y)))).mpr
  have d := congrArg (fun z => z * min (g 0) (g 1)) e
  linarith [mul_le_mul_of_nonneg_left (min_le_left (g 0) (g 1)) (q.1 0),
    mul_le_mul_of_nonneg_left (min_le_right (g 0) (g 1)) (q.1 1)]

end
end EpsNets3D.Transversals.Variance
