module

public import EpsNetsAnalysis.Transversals.Remaining.SlackBill

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

open ExchangeRate

theorem star_quality (r : ℕ) : 23*r+1 ≤ quality 24 r := by
  induction r with
  | zero => simp [quality]
  | succ r ih => rw [quality]; omega

theorem shorten {r G K : ℕ} (h : quality 24 r * (2*G) ≤ quality 24 r * (24*K) + K) :
    (23*r+1)*(2*G) ≤ (23*r+1)*(24*K)+K := by
  rcases le_total (2*G) (24*K) with l|l
  · exact (Nat.mul_le_mul_left _ l).trans (Nat.le_add_right _ _)
  nlinarith only [h,Nat.mul_le_mul (star_quality r) l,
    Nat.mul_le_mul_right (2*G-24*K) (star_quality r),
    congrArg (fun x => quality 24 r * x) (Nat.sub_add_cancel l),
    congrArg (fun x => (23*r+1) * x) (Nat.sub_add_cancel l)]

theorem star_price {r G K : ℕ} (h : quality 24 r * (2*G) ≤ quality 24 r * (24*K) + K) :
    (G : ℝ) ≤ stars r * (4*K) := by
  have w : (23*(r:ℝ)+1)*(2*G) ≤ (23*(r:ℝ)+1)*(24*K)+K := by exact_mod_cast shorten h
  unfold stars
  field_simp
  linarith

theorem block_price {r T W : ℕ} (p : 0 < r)
    (h : 16*r*T ≤ 4*(16*r+1)*W) : (T:ℝ) ≤ blocks r * W := by
  have w : 16*(r:ℝ)*T ≤ 4*(16*(r:ℝ)+1)*W := by exact_mod_cast h
  unfold blocks
  field_simp
  linarith

def ratio (r : ℝ) := 6*(9*stars r+2*blocks r-1)/(34*stars r+7*blocks r-1)

theorem prices {r : ℝ} (p : 1 ≤ r) :
    3 ≤ stars r ∧ 4 ≤ blocks r ∧ blocks r ≤ 9/2 := by
  have h : 0 < r := by linarith
  unfold stars blocks
  refine ⟨le_add_of_nonneg_right (by positivity),le_add_of_nonneg_right (by positivity),?_⟩
  field_simp
  linarith

theorem ratio_fixed : ratio 1 = 19899/12569 := by norm_num [ratio,stars,blocks]

theorem ratio_bound {r : ℝ} (hr : 1 ≤ r) :
    ratio r ≤ 68/43 + 1/r := by
  obtain ⟨a,b,_⟩ := prices hr
  exact (div_le_iff₀ (by linarith)).mpr (rate hr)

theorem ratio_one {r : ℝ} (hr : 1 ≤ r) : 1 ≤ ratio r := by
  obtain ⟨a,b,_⟩ := prices hr
  rw [ratio,le_div_iff₀ (by linarith)]
  linarith

end
end EpsNets3D.Transversals.Stars
