module

public import EpsNetsAnalysis.Transversals.Progress.Sharing

@[expose] public section
namespace EpsNets3D.Transversals.ExchangeRate
open Sharing
noncomputable section

def penalty (r : ℝ) := 1/(2*r)
def stars (r : ℝ) := 3 + 1/(8*(23*r+1))
def blocks (r : ℝ) := 4 + 1/(4*r)

-- 给定整数阶数 r，取 t = 2r + 1。初值 r=1 正好给出正文的固定参数。
theorem counts {r G K P Q L : ℝ} (hr : 1 ≤ r)
    (split : K = P + L) (twice : 2*G - P ≤ 24*K)
    (thrice : 3*G - 2*P - Q ≤ 24*K) (marks : Q ≤ (12+penalty r)*L) :
    G ≤ 4*stars r*K := by
  have p : 0 < r := by linarith
  have t := witness_bound split twice thrice marks (by unfold penalty; positivity)
  have e : 0 < 23 + 2*penalty r := by unfold penalty; positivity
  have id : (23+2*penalty r) * (4*stars r*K) = (276+25*penalty r)*K := by
    unfold penalty stars
    field_simp
    ring
  exact le_of_mul_le_mul_left (t.trans_eq id.symm) e

variable {M R B S W b a H : ℝ}

-- 不除以最优代价或非强制边数，允许为零。
theorem combine (hh : 3 ≤ H) (ha : 4 ≤ a) (hu : a ≤ 9/2)
    (cap : B ≤ 6*M) (joint : B ≤ M + 2*R-S-W) (nb : 0 ≤ b)
    (dense : R-5*S+b ≤ a*W) (star : S-2*b ≤ H*W) :
    (34*H+7*a-1)*B ≤ 6*(9*H+2*a-1)*(M+R) := by
  have sv := savings hh ha hu nb dense star
  have c := mul_le_mul_of_nonneg_left cap (show 0 ≤ 4*H+a-1 by linarith)
  have j := mul_le_mul_of_nonneg_left joint (show 0 ≤ 5*H+a by linarith)
  linarith only [c,j,sv]

theorem rate {r : ℝ} (hr : 1 ≤ r) :
    6*(9*stars r+2*blocks r-1) ≤ (68/43+1/r)*(34*stars r+7*blocks r-1) := by
  have p : 0 < r := by linarith
  unfold stars blocks
  field_simp
  nlinarith

theorem finite {j : ℕ} {G K P Q L : ℝ}
    (nonneg : 0 ≤ M+R) (cap : B ≤ 6*M)
    (joint : B ≤ M + 2*R-S-W) (nb : 0 ≤ b)
    (dense : R-5*S+b ≤ blocks (j+1)*W) (opt : S-2*b ≤ G) (chosen : 4*K ≤ W)
    (split : K = P + L) (twice : 2*G - P ≤ 24*K)
    (thrice : 3*G - 2*P - Q ≤ 24*K) (marks : Q ≤ (12+penalty (j+1))*L) :
    B ≤ (68/43+1/(j+1))*(M+R) := by
  let r : ℝ := j+1
  have hr : 1 ≤ r := by unfold r; simp
  have p : 0 < r := by linarith
  have hh : 3 ≤ stars r := by unfold stars; simp; positivity
  have ha : 4 ≤ blocks r := by unfold blocks; simp; positivity
  have hu : blocks r ≤ 9/2 := by unfold blocks; field_simp; linarith
  have g := counts hr split twice thrice marks
  have star : S-2*b ≤ stars r*W := by
    linarith only [g,opt,mul_le_mul_of_nonneg_left chosen (by linarith : 0 ≤ stars r)]
  have est := combine hh ha hu cap joint nb dense star
  have main := est.trans (mul_le_mul_of_nonneg_right (rate hr) nonneg)
  rw [mul_comm (68/43+1/r),mul_assoc (34*stars r+7*blocks r-1)] at main
  exact le_of_mul_le_mul_left main (by linarith)

theorem choose_order {δ : ℝ} (d : 0 < δ) :
    ∃ j : ℕ, 1/((j:ℝ)+1) < δ := by
  obtain ⟨j,h⟩ := exists_nat_gt (1/δ)
  refine ⟨j, (div_lt_iff₀ (by positivity : (0:ℝ) < j+1)).mpr ?_⟩
  linarith [(div_lt_iff₀ d).mp h]

end
end EpsNets3D.Transversals.ExchangeRate
