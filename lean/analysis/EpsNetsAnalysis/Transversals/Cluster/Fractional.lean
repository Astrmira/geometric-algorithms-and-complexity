module

public import EpsNetsAnalysis.Transversals.Cluster.Weights
public import EpsNetsAnalysis.Transversals.Cluster.Primal
public import EpsNetsAnalysis.Transversals.Cluster.Integral

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

variable [NeZero m]

def reward (R : Node m → Node m → Prop) (u : Node m) :=
  ∑ d : Disk m, if R u (.inr d) then weight d else 0

omit [NeZero m] in
theorem particle_total (h : Spec R) (p : Particle m) :
    reward R (.inl p) + (14+33*(m-1)+18*(m-1)^2) = m*scale m := by
  rw [reward,←lost p,←sum_add_distrib,←total]
  apply sum_congr rfl
  intro d _
  by_cases b : blocks d p <;> simp [h.test,b]

omit [NeZero m] in
theorem disk_total (h : Spec R) (D : Disk m) :
    4*reward R (.inr D) ≤ 3*(m*scale m) := by
  refine le_trans (Nat.mul_le_mul_left 4 ?_) (side_cap (sign D) m)
  apply sum_le_sum
  intro F _
  by_cases e : R (.inr D) (.inr F)
  · rw [ite_eq_left e,ite_eq_left (h.opposite D F e).symm]
  rw [ite_eq_right e]
  exact Nat.zero_le _

theorem load_cap (h : Spec R) (u : Node m) :
    28*(reward R u:ℝ) ≤ (22*(m:ℝ)-1)*(scale m:ℝ) := by
  have v : (1:ℕ) ≤ m := NeZero.pos m
  have l : (1:ℝ) ≤ m := by exact_mod_cast v
  rcases u with p|D
  · have j := congrArg (fun n : ℕ => (n:ℝ)) (particle_total h p)
    unfold scale at j ⊢
    rw [Nat.cast_add] at j
    push_cast [Nat.cast_sub v] at j ⊢
    linarith
  have k : 4*(reward R (.inr D):ℝ) ≤ 3*((m:ℝ)*scale m) := by exact_mod_cast disk_total h D
  linarith [mul_nonneg (sub_nonneg.mpr l) (Nat.cast_nonneg (α:=ℝ) (scale m))]

def dual : Node m → ℝ := Sum.elim (fun _ => 0) (fun d => (weight d:ℝ))

theorem dual_total (m : ℕ) : (∑ u : Node m,dual u) = (m:ℝ)*scale m := by
  rw [Fintype.sum_sum_type]
  change (∑ _ : Particle m,(0:ℝ)) + ∑ d : Disk m,(weight d:ℝ) = _
  rw [sum_const_zero,zero_add,←Nat.cast_sum,total,Nat.cast_mul]

theorem dual_reward (u : Node m) : load (rev R) dual u = (reward R u:ℝ) := by
  rw [load,sum_filter,Fintype.sum_sum_type]
  have z : (∑ p : Particle m, if rev R (.inl p) u then dual (.inl p) else 0) = 0 :=
    sum_eq_zero fun p _ => by split <;> rfl
  rw [z,zero_add,reward,Nat.cast_sum]
  exact sum_congr rfl fun i _ => by
    by_cases a : R u (.inr i)
    · rw [ite_eq_left a,ite_eq_left (show rev R (.inr i) u from a)];rfl
    rw [ite_eq_right a,ite_eq_right (show ¬rev R (.inr i) u from a),Nat.cast_zero]

theorem lower (h : Spec R) : 28*(m:ℝ)/(22*m-1) ≤ lp R := by
  have a : (1:ℝ) ≤ m := by exact_mod_cast NeZero.pos m
  have t : (0:ℝ)<scale m := by unfold scale;positivity
  obtain ⟨w,b,g⟩ := h.choices.solvable.optimal
  have v : (m:ℝ)*scale m ≤ ∑ u,w u * reward R u := by
    rw [←dual_total]
    simp_rw [←dual_reward]
    refine b.test (fun u => ?_)
    cases u <;> simp [dual]
  have l := sum_le_sum (s:=univ) fun i _ =>
    mul_le_mul_of_nonneg_left (load_cap h i) (b.lo i)
  simp_rw [show ∀ i,w i * (28*(reward R i:ℝ)) = 28*(w i*reward R i) from fun i => by ring] at l
  rw [←mul_sum,←sum_mul,g] at l
  rw [div_le_iff₀ (by linarith)]
  apply le_of_mul_le_mul_right _ t
  linarith

theorem fractional (h : Spec R) : lp R = 28*(m:ℝ)/(22*m-1) :=
  (upper h).antisymm (lower h)

end
end EpsNets3D.Transversals.Cluster
