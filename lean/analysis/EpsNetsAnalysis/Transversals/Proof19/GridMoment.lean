module

public import EpsNetsAnalysis.Transversals.Proof19.GridProjection

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}

open Curve
def mon (k : ℕ) (i : I) : Vec (Unit ⊕ Fin (2*k)) :=
  join (head 1) (fun r => label i ^ (r.val+1))

def dual (k : ℕ) (S : Finset I) : Vec (Unit ⊕ Fin (2*k)) :=
  join (head (1 - 2*(roots S).coeff 0)) (fun r => -2*(roots S).coeff (r.val+1))

theorem moment_dot (S : Finset I) (i : I) (q : S.card ≤ k) :
    dot (mon k i) (dual k S) = 1 - 2 * (roots S).eval (label i) := by
  rw [mon,dual,join_dot,head_dot,one_mul,eval_split q,dot]
  rw [mul_add,←sub_sub,sub_eq_add_neg (_ - _),mul_sum,← sum_neg_distrib]
  congr 1
  apply sum_congr rfl
  intro i _
  ring

theorem sign (S : Finset I) (i : I) (q : S.card ≤ k) :
    i ∈ S ↔ 0 < dot (mon k i) (dual k S) := by
  rw [moment_dot S i q]
  constructor
  · intro a;rw [vanishes S a];norm_num
  intro t
  by_contra b
  have := separated S (a:=label i) (fun j r h => b ((label_inj h) ▸ r))
  omega

def amp (I : Type) [Fintype I] (k : ℕ) := (Fintype.card I+(1:ℤ))^(2*k)

theorem mon_bound (i : I) (k : ℕ) : Small (mon k i) (amp I k) := by
  refine Small.joined (fun _ => ?_) (fun r => ?_)
  · rw [head,abs_one]
    exact one_le_pow₀ (by simp)
  rw [abs_pow,abs_of_pos (label_pos i)]
  have a := label_le i
  have b := label_pos i
  refine (pow_le_pow_left₀ b.le (by omega : label i ≤ Fintype.card I+(1:ℤ)) _).trans ?_
  exact pow_le_pow_right₀ (by omega) r.isLt

end
end EpsNets3D.Transversals.Hard.Grid
