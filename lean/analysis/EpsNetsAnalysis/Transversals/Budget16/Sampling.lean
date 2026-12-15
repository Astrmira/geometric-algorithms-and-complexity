module

public import EpsNetsAnalysis.Transversals.Budget16.Upper

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

open Prob Shallow
variable [Fintype I] [Fintype J] {R : I → J → Prop} {a : I → ℝ} {m : ℕ}

/-- 独立抽样中单项失败的概率界，覆盖事件按原始索引判定。 -/
theorem miss (P : Law I) (S : Finset I) (u : 0 < w) (v : 1/w ≤ mass P S)
    (p : 1 ≤ n) (q : w*log (2*n:ℝ) ≤ m) :
    (product (fun _ : Fin m => P)).avg (fun x => ∏ i, (1-bit S (x i))) ≤ 1/(2*n:ℝ) := by
  have e : P.avg (fun i => 1-bit S i) = 1-mass P S := by
    rw [P.avg_sub (fun _ => 1) (bit S),P.avg_const,bit_mass]
  have l := add_one_le_exp (-(1/w))
  have j : 0 ≤ P.avg (fun i => 1-bit S i) := by
    unfold Law.avg
    exact sum_nonneg fun i _ => mul_nonneg (P.nonneg _) (by simp only [bit];split <;>norm_num)
  rw [product_avg (fun _ : Fin m => P) (fun _ i => 1-bit S i),prod_const,card_univ,Fintype.card_fin]
  refine (pow_le_pow_left₀ j (by linarith only [l,v,e] :
    P.avg (fun i => 1-bit S i) ≤ exp (-(1/w))) m).trans ?_
  rw [←exp_nat_mul,one_div (2*n:ℝ),←exp_log (by positivity : 0 < (2*n:ℝ)),←exp_neg,exp_le_exp]
  rw [mul_neg,mul_one_div,neg_le_neg_iff,le_div_iff₀ u,mul_comm]
  exact q

theorem samples (h : Feasible R a) (z : 0 < ∑ i,a i)
    (b : Fintype.card J ≤ n) (p : 1 ≤ n) (t : (∑ i,a i)*log (2*n:ℝ) ≤ m) :
    ∃ x : Fin m → I, Cover R (univ.image x) := by
  let P := Shared.normalized h z
  let Q := product (fun _ : Fin m => P)
  let S (j : J) := univ.filter fun i => R i j
  let f (j : J) (x : Fin m → I) : ℝ := ∏ i, (1-bit (S j) (x i))
  have a (j : J) : Q.avg (f j) ≤ 1/(2*n:ℝ) := miss P (S j) z (norm_mass h z j) p t
  have q : Q.avg (fun x => ∑ j, f j x) ≤ 1/2 := by
    rw [Q.avg_sum univ f]
    refine (sum_le_sum fun j _ => a j).trans ?_
    rw [sum_const,card_univ,nsmul_eq_mul,mul_one_div,div_le_iff₀ (by positivity)]
    linarith only [Nat.cast_le (α:=ℝ) |>.mpr b]
  by_contra! e
  have v : Q.avg (fun _ => 1) ≤ Q.avg (fun x => ∑ j, f j x) := by
    apply Q.avg_le
    intro x
    have k := e x
    unfold Cover at k
    push Not at k
    obtain ⟨j,u⟩ := k
    have y (i : Fin m) : x i ∉ S j := fun g => u _ (mem_image_of_mem x (mem_univ i)) (mem_filter.mp g).2
    have c : f j x = 1 := by simp [f,bit,y]
    rw [←c]
    exact single_le_sum (f:=fun j => f j x)
      (fun _ _ => prod_nonneg fun _ _ => by unfold bit;split <;>norm_num) (mem_univ j)
  rw [Q.avg_const] at v
  linarith

end
end EpsNets3D.Transversals.Budget16
