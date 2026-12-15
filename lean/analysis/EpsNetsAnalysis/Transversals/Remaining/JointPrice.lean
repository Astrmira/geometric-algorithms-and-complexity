module

public import EpsNetsAnalysis.Transversals.Remaining.JointRate

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

open ExchangeRate

-- o 为非强制边数。两个候选同时与基线比较，无需知道比较图。
theorem joint_price {r M o S b B W K G T : ℕ} (p : 0 < r)
    (cap : B ≤ 6*M) (choice₁ : B + S + W ≤ M + 2*o)
    (choice₂ : B + S + 4*K ≤ M + 2*o)
    (balance : T + 5*S = o+b) (best : S ≤ G + 2*b)
    (big : 16*r*T ≤ 4*(16*r+1)*W)
    (team : quality 24 r * (2*G) ≤ quality 24 r * (24*K) + K) :
    (B:ℝ) ≤ ratio r * (M + (o:ℝ)) := by
  have q : (1:ℝ) ≤ r := by exact_mod_cast (show 1 ≤ r by omega)
  obtain ⟨hh,ha,hu⟩ := prices q
  let w : ℝ := max W ((4:ℝ)*K)
  have lo : (W:ℝ) ≤ w := le_max_left _ _
  have hi : 4*(K:ℝ) ≤ w := le_max_right _ _
  have ca : (B:ℝ) ≤ 6*M := by exact_mod_cast cap
  have jo : (B:ℝ) ≤ M + 2*(o:ℝ)-S-w := by
    have a : (B:ℝ)+S+W ≤ M + 2*(o:ℝ) := by exact_mod_cast choice₁
    have b' : (B:ℝ)+S+4*K ≤ M + 2*(o:ℝ) := by exact_mod_cast choice₂
    unfold w
    rcases le_total (W:ℝ) (4*K) with h|h
    · rw [max_eq_right h]; linarith
    rw [max_eq_left h]; linarith
  have de : (o:ℝ)-5*S+b ≤ blocks r*w := by
    have h : (T:ℝ)+5*S=o+(b:ℝ) := by exact_mod_cast balance
    linarith only [h,block_price p big,mul_le_mul_of_nonneg_left lo (by linarith : 0 ≤ blocks r)]
  have st : (S:ℝ)-2*b ≤ stars r*w := by
    have h : (S:ℝ) ≤ G+2*(b:ℝ) := by exact_mod_cast best
    linarith only [h,star_price team,mul_le_mul_of_nonneg_left hi (by linarith : 0 ≤ stars r)]
  have u := combine hh ha hu ca jo (Nat.cast_nonneg b) de st
  rw [ratio,div_mul_eq_mul_div,le_div_iff₀ (by linarith),mul_comm (B:ℝ)]
  exact u

end
end EpsNets3D.Transversals.Stars
