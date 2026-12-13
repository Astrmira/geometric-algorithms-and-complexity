module

public import EpsNetsAnalysis.Transversals.Grid.Cost
public import EpsNetsAnalysis.Transversals.Grid.Entropy

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

variable {α ρ : Type} {R : ρ → α → Prop} {x : Label → α} {L : Finset Label}

variable {t : ℝ}

theorem log_two (t : ℝ) (h : 0 < t) : lg (2*t) = lg t + 1 := by
  rw [lg,lg,Real.log_mul (by norm_num) h.ne',add_div,div_self (Real.log_pos (by norm_num)).ne',add_comm]

theorem log_four (h : 4 ≤ t) : 2 ≤ lg t := by
  have a := lg_mono (by norm_num : 0 < (2:ℝ)^2) (by norm_num;exact h : (2:ℝ)^2 ≤ t)
  simpa [lg_pow] using a

theorem linear_log (h : 4 ≤ t) : 1 + lg t ≤ t := by
  have u := Real.log_le_sub_one_of_pos (show 0 < t/2 by linarith)
  rw [Real.log_div (by linarith) (by norm_num)] at u
  unfold lg
  rw [←le_sub_iff_add_le',div_le_iff₀ (Real.log_pos (by norm_num))]
  nlinarith [Real.log_two_gt_d9]

theorem optimum (h : 4 ≤ t) (tq : t ≤ 2*q) (qt : 2*(q:ℝ) ≤ t+2)
    (D : 2*q ≤ 2^d) :
    t/8*lg t ≤ (left d q).card*(1-(1/t)*q) := by
  have l := log_four h
  have p : 0 < t := by linarith
  have a := lg_mono p tq
  have v : 0 ≤ 1-1/t*q := by
    rw [one_div,inv_mul_eq_div]
    exact sub_nonneg.mpr ((div_le_one p).mpr (by linarith))
  have cap : 2*(q:ℝ)*(lg t+1)/4 ≤ (left d q).card := by
    linarith [left_size D,mul_le_mul_of_nonneg_left a (by positivity : 0 ≤ 2*(q:ℝ))]
  apply le_trans _ (mul_le_mul_of_nonneg_right cap v)
  have y : (2*(q:ℝ)-t)^2 ≤ 4 := by nlinarith
  have z : 4*(lg t+1) ≤ t^2 := by nlinarith [linear_log h]
  have w := mul_le_mul_of_nonneg_right y (by linarith : 0 ≤ lg t+1)
  field_simp
  linarith only [w,z]

theorem depth (q : ℕ) (h : 1 ≤ q) :
    ∃ d : ℕ, 1 ≤ d ∧ 2*q ≤ 2^d ∧ 2^d ≤ 2*(2*q) := by
  obtain ⟨k,p,g⟩ := exists_nat_pow_near (x := 2*q) (y := (2:ℕ))
    (by omega) (by decide)
  exact ⟨k+1,by omega,g.le,by rw [pow_succ];omega⟩

theorem size_top (h : 4 ≤ t) (qt : 2*(q:ℝ) ≤ t+2)
    (p : 1 ≤ d) (u : 2^d ≤ 2*(2*q)) :
    ((left d q).card:ℝ) ≤ 3*t*lg t := by
  have v : (2:ℝ)^d ≤ 2*(2*q) := by exact_mod_cast u
  have a : (d:ℝ) ≤ lg t+2 := by
    have e := lg_mono (by positivity : 0 < (2:ℝ)^d) (show (2:ℝ)^d ≤ 2*(2*t) by linarith)
    rw [lg_pow, log_two _ (by linarith),log_two _ (by linarith)] at e
    linarith
  have e : 4*((labels d).card:ℝ) = ((d:ℝ)+3)*2^d := by exact_mod_cast labels_card p
  apply (Nat.cast_le.mpr (card_le_card (show left d q ⊆ labels d from filter_subset ..))).trans
  have b : ((d:ℝ)+3)*2^d ≤ (4*lg t)*(3*t) := mul_le_mul
    (by linarith [log_four h]) (by linarith) (by positivity) (by linarith [log_four h])
  linarith

theorem real_lower (h : 4 ≤ t) (rep : ∀ d, 1 ≤ d → ∃ x, Represents R d x) :
    ∃ P : Finset α, P.Nonempty ∧ (P.card:ℝ) ≤ 3*t*lg t ∧
      ∀ N, StrongNet R (1/t) P N → t/8*lg t ≤ N.card := by
  let q := ⌈t/2⌉₊
  have tq : t ≤ 2*(q:ℝ) := by unfold q;linarith [Nat.le_ceil (t/2)]
  have qt : 2*(q:ℝ) ≤ t+2 := by unfold q;linarith [Nat.ceil_lt_add_one (by linarith : 0 ≤ t/2)]
  have u : 1 ≤ q := by exact_mod_cast (show (1:ℝ) ≤ q by linarith)
  obtain ⟨d,p,v,w⟩ := depth q u
  obtain ⟨x,g⟩ := rep d p
  have ne : (0,0,0) ∈ left d q := mem_filter.mpr ⟨by simp,by simp [fits];omega⟩
  refine ⟨(left d q).image x,⟨_,mem_image_of_mem _ ne⟩,?_,?_⟩
  · exact (Nat.cast_le.mpr card_image_le).trans (size_top h qt p w)
  exact fun N r => (optimum h tq qt v).trans (strict_lower g v Subset.rfl r)

end
end EpsNets3D.Transversals.Grid
