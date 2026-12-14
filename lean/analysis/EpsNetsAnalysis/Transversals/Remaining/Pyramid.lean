module

public import EpsNetsAnalysis.Transversals.Remaining.MaxRates

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

abbrev Cube (d h : ℕ) := Fin d → Fin (2^h)
abbrev Level (h : ℕ) := Fin (h+1)
abbrev Box (d h : ℕ) := Σ j : Level h, Cube d (h-j.val)

variable {d h : ℕ}

theorem count_cells (d h : ℕ) : Fintype.card (Cube d h) = (2^h)^d := by
  simp [Cube]

theorem volume (d : ℕ) (j : Level h) :
    (2^j.val)^d * Fintype.card (Cube d (h-j.val)) = Fintype.card (Cube d h) := by
  rw [count_cells,count_cells,← mul_pow,← pow_add,Nat.add_sub_of_le (by omega : j.val ≤ h)]

theorem quarter_sum (h : ℕ) : (∑ j : Level h,(3/4:ℝ)^j.val) ≤ 4 := by
  have a := geom_sum_mul (3/4:ℝ) (h+1)
  rw [← Fin.sum_univ_eq_sum_range] at a
  linarith only [a,show (0:ℝ) ≤ (3/4:ℝ)^(h+1) by positivity]

theorem count_boxes (D : 1 ≤ d) (h : ℕ) :
    (Fintype.card (Box d h):ℝ) ≤ 4*Fintype.card (Cube d h) := by
  have l (j : Level h) :
      (Fintype.card (Cube d (h-j.val)):ℝ) ≤ (3/4:ℝ)^j.val*Fintype.card (Cube d h) := by
    rw [← volume d j,Nat.cast_mul,Nat.cast_pow,Nat.cast_pow,Nat.cast_ofNat,← mul_assoc]
    apply le_mul_of_one_le_left (by positivity)
    apply le_trans (b:=(3/4:ℝ)^j.val*2^j.val)
    · rw [← mul_pow]
      exact one_le_pow₀ (by norm_num)
    · have half : (1:ℝ) ≤ 2^j.val := one_le_pow₀ (by norm_num)
      exact mul_le_mul_of_nonneg_left (by simpa using pow_le_pow_right₀ half D) (by positivity)
  rw [Fintype.card_sigma,Nat.cast_sum]
  apply (sum_le_sum (fun j _ => l j)).trans
  rw [← sum_mul]
  exact mul_le_mul_of_nonneg_right (quarter_sum h) (Nat.cast_nonneg _)

def Thin (U : Box d h → Finset (Cube d h)) (C : ℝ) :=
  ∀ z, (U z).card*(2:ℝ)^z.1.val ≤ C*((2:ℝ)^z.1.val)^d

variable {U : Box d h → Finset (Cube d h)} {C : ℝ}

theorem cell_rate (D : 1 ≤ d) (v : Thin U C) (z : Box d h) {a : ℝ} (p : 0 ≤ a) :
    (U z).card*a^(exponent d) ≤ C*(3/4:ℝ)^z.1.val*(((2:ℝ)^z.1.val)^d+a) := by
  let j := z.1.val
  have u := (le_div_iff₀ (by positivity : 0 < (2:ℝ)^j)).mpr (v z)
  have l := rpow_nonneg p (exponent d)
  apply (mul_le_mul_of_nonneg_right u l).trans
  have n := (Nat.cast_nonneg _).trans u
  apply (mul_le_mul_of_nonneg_left (vary D j p) n).trans
  rw [show (3/4:ℝ)^z.1.val = (3/2:ℝ)^j/2^j by rw [← div_pow]; norm_num [j]]
  unfold j
  exact le_of_eq (by field_simp)

theorem layer_rate (D : 1 ≤ d) (v : Thin U C) (cp : 0 ≤ C)
    (j : Level h) {a : Box d h → ℝ} (p : ∀ z, 0 ≤ a z) {R : ℝ}
    (total : ∑ q,a ⟨j,q⟩ ≤ R) :
    (∑ q,(U ⟨j,q⟩).card*(a ⟨j,q⟩)^(exponent d)) ≤
      C*(3/4:ℝ)^j.val*(Fintype.card (Cube d h)+R) := by
  apply (sum_le_sum (s:=univ) fun q _ => cell_rate D v ⟨j,q⟩ (p _)).trans
  dsimp only
  rw [← mul_sum,sum_add_distrib,sum_const,card_univ,nsmul_eq_mul,mul_comm
      (Fintype.card (Cube d (h-j.val)):ℝ)]
  have id : ((2:ℝ)^j.val)^d * Fintype.card (Cube d (h-j.val)) =
      Fintype.card (Cube d h) := by exact_mod_cast volume d j
  rw [id]
  exact mul_le_mul_of_nonneg_left (add_le_add le_rfl total) (by positivity)

end
end EpsNets3D.Transversals.GridEntropy
