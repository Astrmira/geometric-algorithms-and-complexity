module

public import EpsNetsAnalysis.Transversals.Proof17.SupportCells

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

def firstBill (i : ℕ) := (3*i+1)*level i + (3*i+2)*level (i+1)
def secondBill (i : ℕ) :=
  (6*i^2+4*i+1)*level i + (6*i^2+8*i+3)*level (i+1)

theorem cell_integral (h : i < 160) (n : ℕ) :
    (∫ z in (i:ℝ)/80..((i:ℝ)+1)/80, z^n * roof z) =
    ((((i:ℝ)+1)/80)^(n+1)-(i/80:ℝ)^(n+1))/((n:ℝ)+1) *
      (high i*(i+1)-high (i+1)*i) +
    ((((i:ℝ)+1)/80)^(n+1+1)-(i/80:ℝ)^(n+1+1))/(((n+1:ℕ):ℝ)+1) *
      (80*(high (i+1)-high i)) := by
  rw [← integral_pow,← integral_pow,← intervalIntegral.integral_mul_const,
    ← intervalIntegral.integral_mul_const,← intervalIntegral.integral_add
      (((continuous_id'.fun_pow n).mul_const _).intervalIntegrable _ _)
      (((continuous_id'.fun_pow (n+1)).mul_const _).intervalIntegrable _ _)]
  apply intervalIntegral.integral_congr
  rw [Set.uIcc_of_le (by linarith)]
  intro z p
  dsimp only
  rw [on_cell (z:=z) h (by linarith [p.1]) (by linarith [p.2]),link,pow_succ]
  ring

theorem cell_one (h : i < 160) :
    (∫ z in (i:ℝ)/80..((i:ℝ)+1)/80, z^1*roof z) = (firstBill i:ℝ)/38400000000 := by
  rw [cell_integral h,firstBill,high,high]
  push_cast
  ring

theorem cell_two (h : i < 160) :
    (∫ z in (i:ℝ)/80..((i:ℝ)+1)/80, z^2*roof z) = (secondBill i:ℝ)/6144000000000 := by
  rw [cell_integral h,secondBill,high,high]
  push_cast
  ring

end
end EpsNets3D.Transversals.Records.Large
