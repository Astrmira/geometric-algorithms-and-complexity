module

public import EpsNetsAnalysis.Transversals.Proof17.MaximumCost

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Real
variable {n y j l c z : ℝ}

def G (n z : ℝ) := 3*z*n^2 - 3*z^2*n - 2*z^3
def B (n z : ℝ) := 3*z*n^2 - 9*z^2*n + 6*z^3

def beta := (3-√3)/6
def Constant (c : ℝ) := 1089596426/10000000000 < c ∧ c < 1089596427/10000000000 ∧
  3*c-3*c^2-2*c^3 = 1/(2*√3)

theorem six : √3/6 = (1:ℝ)/(2*√3) := by
  have h : 0 < √3 := by positivity
  field_simp
  nlinarith [sq_sqrt (by norm_num : (0:ℝ) ≤ 3)]

theorem has_constant : ∃ c : ℝ, Constant c := by
  let a : ℝ := 1089596426/10000000000
  let b : ℝ := 1089596427/10000000000
  let P := fun c : ℝ => 3*c-3*c^2-2*c^3
  have l : P a < √3/6 := by
    rw [lt_div_iff₀ (by norm_num),lt_sqrt (by norm_num [P,a])];norm_num [P,a]
  have r : √3/6 < P b := by
    rw [div_lt_iff₀ (by norm_num),sqrt_lt (by norm_num) (by norm_num [P,b])]
    norm_num [P,b]
  obtain ⟨c,⟨u,w⟩,k⟩ := intermediate_value_Icc (show a ≤ b by norm_num [a,b])
    (show ContinuousOn P (Set.Icc a b) by unfold P;fun_prop) (Set.mem_Icc.mpr ⟨l.le,r.le⟩)
  exact ⟨c,lt_of_le_of_ne u (fun e => l.ne ((congrArg P e).trans k)),
    lt_of_le_of_ne w (fun e => r.ne (k.symm.trans (congrArg P e))),k.trans six⟩

theorem beta_range : 1/5 < beta ∧ beta < 1/4 := by
  have u : (3:ℝ)/2 < √3 := (lt_sqrt (by norm_num)).mpr (by norm_num)
  have v : √3 < (9:ℝ)/5 := (sqrt_lt (by norm_num) (by norm_num)).mpr (by norm_num)
  unfold beta
  constructor <;> linarith

theorem balanced (h : Constant c) (n : ℝ) : G n (c*n) = B n (beta*n) := by
  have p : 3*c-3*c^2-2*c^3 = √3/6 := h.2.2.trans six.symm
  have e := sq_sqrt (by norm_num : (0:ℝ) ≤ 3)
  unfold G B beta
  linear_combination n^3*p + (√3*n^3/36)*e

end
end EpsNets3D.Transversals.Records.PairDepth
