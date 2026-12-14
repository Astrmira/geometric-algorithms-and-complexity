module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorCoin
public import EpsNetsAnalysis.Transversals.Remaining.DrawDefect

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable [Fintype I]

def Trial.race (D : Trial I) (p : Law I) (k : ℕ) :=
  (iid p (Fin k)).avg (fun y => D.three y)

theorem Trial.race_le (D : Trial I) (p : Law I) (k : ℕ) :
    D.race p k ≤ (iid p (Fin k)).avg (fun y => flag (D.runs (support y))) :=
  Law.avg_le _ (fun y => (D.bounds y).2)

theorem race_close (p : Law I) {n : ℕ} (D : Trial (Copies I n)) (gp : General D.site univ) (k : ℕ) :
    (iid (divided p n) (Fin k)).avg (fun y => flag (D.runs (support y))) ≤
      D.race (divided p n) k + errorRate (Fin k) n := by
  rw [← one_mul (errorRate (Fin k) n)]
  exact under_good p n 1 (fun y t => (Trial.recovers gp t).symm.le)
    (fun y => sub_le_self _ (D.bounds y).1 |>.trans (flag_le _)) zero_le_one

theorem Trial.three_means (D : Trial I) (p : Law I) (r : ℕ) :
    D.race p (r+2) =
      D.coin p 0 (fun z => z^(r+2)) +
      (r+2:ℝ) * D.coin p 1 (fun z => z^(r+1)) +
      ((r+2:ℝ)*(r+1)/2) * D.coin p 2 (fun z => z^r) := by
  have e : ((r+2).choose 2:ℝ) = (r+2:ℝ)*(r+1)/2 := by
    have z : (r+2).choose 2 * 2 = (r+2)*(r+1) := by
      simpa using (Nat.add_one_mul_choose_eq (r+1) 1).symm
    apply (eq_div_iff (show (2:ℝ) ≠ 0 by norm_num)).mpr
    exact_mod_cast z
  simp only [race,three,Law.avg_add,block_mean,Fintype.card_fin,e]
  simp

end
end EpsNets3D.Transversals.Records
