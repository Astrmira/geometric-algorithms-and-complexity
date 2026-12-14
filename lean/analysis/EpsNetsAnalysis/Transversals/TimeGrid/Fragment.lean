module

public import EpsNetsAnalysis.Transversals.TimeGrid.Energy

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


theorem Good.fragment (g : Good Q a n B δ) (h : Increment Q K M) (b : 0 < B)
    (p : i < j) (r : j ≤ n) :
    (line Q a (n*B)-δ) * ((j:ℝ)-i)*B ≤ Q (start a B i) (start a B j) := by
  have q : 0 < j-i := by omega
  have t := h.tile (start a B i) B q
  rw [show start (start a B i) B (j-i)=start a B j by
    rw [start,start,start,add_assoc,←add_mul,Nat.add_sub_of_le p.le]] at t
  apply le_trans _ t
  have c (k) (v : k ∈ range (j-i)) :
      (line Q a (n*B)-δ)*(B:ℝ) ≤ Q (start (start a B i) B k) (start (start a B i) B k+B) := by
    have o := mem_range.mp v
    have l := (abs_le.mp (g (i+k) (mem_range.mpr (by omega)))).1
    rw [show start (start a B i) B k=start a B (i+k) by simp [start,add_mul,add_assoc],
      ←line_mul b Q (start a B (i+k)),mul_comm (line Q a (n*B)-δ)]
    exact mul_le_mul_of_nonneg_left (by linarith) (Nat.cast_nonneg _)
  apply le_trans _ (sum_le_sum c)
  rw [sum_const,nsmul_eq_mul,card_range,Nat.cast_sub p.le]
  exact le_of_eq (by ring)

theorem rounded (a : ℕ) (b : 0 < B)
    (m : a ≤ s) (e : s ≤ t) (k : t ≤ a+n*B) (y : s+2*B < t) :
    ∃ i j,i < j ∧ j ≤ n ∧ s ≤ start a B i ∧ start a B j ≤ t ∧
      t-s ≤ (j-i)*B+2*B := by
  let i := (s-a)/B+1
  let j := (t-a)/B
  have p := Nat.div_mul_le_self (s-a) B
  have q := Nat.div_mul_le_self (t-a) B
  have r := (Nat.div_lt_iff_lt_mul b).mp (Nat.lt_succ_self ((s-a)/B))
  have v := (Nat.div_lt_iff_lt_mul b).mp (Nat.lt_succ_self ((t-a)/B))
  rw [Nat.succ_mul] at r v
  have c : i*B < j*B := by
    unfold i j
    rw [add_mul,one_mul]
    omega
  have d := Nat.lt_of_mul_lt_mul_right c
  have z : j ≤ n := Nat.le_of_mul_le_mul_right (by unfold j;omega : j*B ≤ n*B) b
  refine ⟨i,j,d,z,?_,?_,?_⟩
  · unfold start i
    rw [add_mul,one_mul]
    omega
  · unfold start j
    omega
  rw [Nat.sub_mul]
  unfold i j
  rw [add_mul,one_mul]
  omega

end
end EpsNets3D.Transversals.TimeGrid
