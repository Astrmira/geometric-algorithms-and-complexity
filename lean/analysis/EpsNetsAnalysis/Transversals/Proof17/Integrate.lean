module

public import EpsNetsAnalysis.Transversals.Proof17.GaleShell
public import EpsNetsAnalysis.Transversals.Remaining.LayerLoss

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}

abbrev Poly := Polynomial ℝ
def Y : Poly := 1-X

/-- 系数序列的迭代前缀和，每次累加正好消去一个因子 1−X。 -/
def acc : ℕ → ℕ → Poly →ₗ[ℝ] ℝ
  | 0,r => lcoeff ℝ r
  | k+1,r => ∑ i ∈ range (r+1), acc k i

theorem plain (r) (p : Poly) : acc 0 r p = p.coeff r := by rw [acc];rfl

theorem step (k r) (p : Poly) : acc (k+1) r p = ∑ i ∈ range (r+1), acc k i p := by
  rw [acc,LinearMap.sum_apply]

theorem cancel (k r) (p : Poly) : acc (k+1) r (Y*p) = acc k r p := by
  induction k generalizing r with
  | zero =>
    induction r with
    | zero => simp [step,plain,Y,sub_mul]
    | succ r ih =>
      rw [step,sum_range_succ,← step,ih,plain]
      simp [Y,sub_mul,plain,coeff_X_mul]
  | succ k ih =>
    rw [step]
    simp_rw [ih]
    exact (step _ _ _).symm

theorem cancel_pow (k r n) (p : Poly) : acc (k+n) r (p*Y^n) = acc k r p := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [pow_succ,← add_assoc,← mul_assoc,mul_comm _ Y,cancel,ih]

theorem later (k) (l : r < m) (p : Poly) : acc k r (X^m * p) = 0 := by
  induction k generalizing r with
  | zero => rw [plain,coeff_X_pow_mul',ite_eq_right l.not_ge]
  | succ k ih =>
    rw [step]
    exact sum_eq_zero fun i h => ih (by have := mem_range.mp h;omega)

theorem at_most (r m : ℕ) : acc 1 r (X^m) = flag (m ≤ r) := by
  rw [step]
  simp_rw [plain,coeff_X_pow]
  rw [sum_ite_eq']
  simp [flag]

theorem all_weight (r) : acc 2 r 1 = (r:ℝ)+1 := by
  rw [step]
  have a (i) : acc 1 i 1 = 1 := by simpa [flag] using at_most i 0
  simp [a]

theorem linear_weight (r) : acc 3 r 1 = ((r:ℝ)+1)*(r+2)/2 := by
  rw [step]
  induction r with
  | zero => norm_num [all_weight]
  | succ r ih =>
    rw [sum_range_succ,ih,all_weight]
    push_cast
    ring

theorem cap_identity (l : 2*r+4 ≤ m) :
    acc 4 r (((2:ℝ)*m) • Y - (4:ℝ) • (1:Poly)) =
      ∑ j ∈ range (r+1), (cap m j:ℝ) := by
  rw [step]
  refine sum_congr rfl fun j t => ?_
  have x : acc 3 j Y = (j:ℝ)+1 := by rw [← all_weight,← cancel 2 j,mul_one]
  rw [map_sub,map_smul,map_smul,x,linear_weight,smul_eq_mul,smul_eq_mul,
    cap_real _ _ (by have := mem_range.mp t;omega)]
  ring

end
end EpsNets3D.Transversals.Records.Prefix
