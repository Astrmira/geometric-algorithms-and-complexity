module

public import EpsNetsAnalysis.Transversals.UniformCover.Values

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

open Filter Topology

theorem rank_one {J : Type} {R : I → J → Prop} (h : Cover R S) :
    SA R (pick S) (fun i j => pick S i * pick S j) ∧
    PSD (pick S) (fun i j => pick S i * pick S j) := by
  have t := h.relax
  constructor
  · refine ⟨t,?_,fun i j => mul_comm _ _,fun i j => mul_nonneg (t.lo _) (t.lo _),
      fun i j => mul_le_of_le_one_right (t.lo _) (t.hi _),?_,?_,?_⟩
    · intro i
      unfold pick
      split <;> norm_num
    · intro i j
      nlinarith [mul_nonneg (sub_nonneg.mpr (t.hi i)) (sub_nonneg.mpr (t.hi j))]
    · intro i j
      rw [load,←mul_sum]
      exact le_mul_of_one_le_right (t.lo _) (t.hit j)
    intro i j
    simp only [load,← one_sub_mul,← mul_sum]
    exact le_mul_of_one_le_right (sub_nonneg.mpr (t.hi _)) (t.hit j)
  intro z
  apply le_of_eq
  simp only [lin,quad,mul_assoc,←mul_sum]
  rw [sq,sum_mul]
  exact sum_congr rfl fun i _ => by ring

theorem one_edge (a : 1 ≤ k) (b : k = Fintype.card I) :
    opt (Complete I k) = 1 ∧ lp (Complete I k) = 1 ∧
    sa (Complete I k) = 1 ∧ sdp (Complete I k) = 1 := by
  have t : opt (Complete I k) = 1 := by rw [opt_complete a b.le,b,Nat.sub_self]
  have l : lp (Complete I k) = 1 := by
    rw [lp_complete a b.le,←b,div_self (by positivity)]
  obtain ⟨S,h,g⟩ := (possible I a).attains
  obtain ⟨u,v⟩ := rank_one h
  exact ⟨t,l,identical u v (by rw [pick_sum,g,t,Nat.cast_one])
    (fun _ _ f => l.ge.trans f.toFeasible.lp_le)⟩

theorem graph (a : 3 ≤ Fintype.card I) :
    sdp (Complete I 2) = (opt (Complete I 2):ℝ) := by
  obtain ⟨o,_,_,h⟩ := piecewise (k:=2) (by decide) (I:=I) a
  rw [o,h,Nat.cast_add,Nat.cast_sub (by omega : 2 ≤ Fintype.card I)]
  have b : 3 ≤ (Fintype.card I:ℝ) := by exact_mod_cast a
  norm_num [crossing]
  split
  · rw [show Fintype.card I = 3 by omega];norm_num
  linarith

end
end EpsNets3D.Transversals.Uniform
