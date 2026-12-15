module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Critical
noncomputable section
open scoped Classical
open Finset Real

variable {n : ℕ} {a b θ η x D A B Δ : ℝ}

-- d 是前三个区间都访问到的字母的跨度，y 是首区间在最后一个字母中的同一次出现。
theorem repeated_visit (d : ℕ → ℝ) (ha : 1 < a) (hb : 0 < b) (hη : 0 < η)
    (hp : 0 < d 0) (hg : ∀ i < n, a*d i ≤ d (i+1))
    (lo : b*η*d n ≤ x) (hi : x ≤ θ*d 0) :
    b*η*a^n ≤ θ ∧ (n : ℝ) ≤ log (θ/(b*η)) / log a := by
  have grow (m : ℕ) (h : m ≤ n) : a^m*d 0 ≤ d m := by
    induction m with
    | zero => simp
    | succ i ih =>
      rw [pow_succ',mul_assoc]
      exact (mul_le_mul_of_nonneg_left (ih (by omega)) (by linarith : 0 ≤ a)).trans (hg i h)
  have hh := grow n le_rfl
  have hu : b*η*a^n ≤ θ := by
    apply (mul_le_mul_iff_left₀ hp).mp
    rw [mul_assoc]
    exact (mul_le_mul_of_nonneg_left hh (by positivity)).trans (lo.trans hi)
  have he : a^n ≤ θ/(b*η) := (le_div_iff₀ (by positivity)).mpr (by rwa [mul_comm])
  have ht : 0 < a := by linarith
  have hl := log_le_log (by positivity) he
  rw [log_pow] at hl
  exact ⟨hu,(le_div_iff₀ (log_pos ha)).mpr hl⟩

theorem cap (d y : ℕ → ℝ) (ha : 1 < a) (hb : 0 < b) (hη : 0 < η)
    (hp : 0 < d 0) (hc : ∀ i j, i < j → j ≤ n+1 →
      a*d i ≤ d j ∧ b*η*d i ≤ y j ∧ y j ≤ θ*d i) :
    (n : ℝ) ≤ log (θ/(b*η)) / log a :=
  (repeated_visit d ha hb hη hp
    (fun i hi => (hc i (i+1) (by omega) (by omega)).1)
    (hc n (n+1) (by omega) le_rfl).2.1
    (hc 0 (n+1) (by omega) le_rfl).2.2).2

-- 端点退化时，外推区间与全局最小端速给出的两个下界可统一使用。
theorem drop {z c : ℝ} (hd : 0 < D) (ha : 1 ≤ A) (hb : 1 ≤ B)
    (hx : 0 ≤ x) (hw : D/A ≤ x ∨ D/B ≤ x)
    (hz : z ≤ 0 ∧ 1/2 ≤ c ∨ 1 ≤ z ∧ c ≤ 1/2)
    (he : |(z-c)*x| ≤ A^2*Δ*D) :
    1/(2*B*A^3) ≤ Δ := by
  have hA : 0 < A := by linarith
  have hB : 0 < B := by linarith
  have hu : D/(A*B) ≤ x := by
    rcases hw with h|h
    · exact (div_le_div_of_nonneg_left hd.le hA (le_mul_of_one_le_right hA.le hb)).trans h
    exact (div_le_div_of_nonneg_left hd.le hB (le_mul_of_one_le_left hB.le ha)).trans h
  have hc : x/2 ≤ |(z-c)*x| := by
    rw [abs_mul,abs_of_nonneg hx]
    have hq : 1/2 ≤ |z-c| := by
      rcases hz with h|h <;> rw [le_abs] <;> rcases h with ⟨h,k⟩ <;> first | left; linarith | right; linarith
    linarith [mul_le_mul_of_nonneg_right hq hx]
  have hk : D/(A*B) ≤ 2*(A^2*Δ*D) := by linarith
  field_simp at hk ⊢
  linarith

end
end EpsNets3D.Transversals.Critical
