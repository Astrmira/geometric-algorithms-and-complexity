module

public import EpsNetsAnalysis.Transversals.ClusterBits.Clear

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}


variable [NeZero m] {f : Node m → Space 3} {B τ : ℝ}

theorem Good.eq_power (h : Good s δ) (H : Band s δ τ m) (p : Particle m) (D : Disk m) :
    diff (nodeAt s δ τ (.inl p)) (nodeAt s δ τ (.inr D)) =
      ratioAt s δ p.1 (idx D) (localArgs τ p.2 (copy D)) *
      power (test τ D) (point τ p) := by
  rw [candidate,demand]
  have v := h.off (z:=localArgs τ p.2 (copy D)) p.1 (idx D) ((H _ _).den _)
  simp only [localArgs,target_index] at v
  exact v

theorem Good.at_copy (h : Good s δ) (H : Band s δ τ m) (g : contact (key e) i) (a b : Fin m) :
    diff (nodeAt s δ τ (.inl (i,a))) (nodeAt s δ τ (.inr (.inl (e,b)))) =
      τ^2 * (ratioAt s δ i (key e) (localArgs τ a b) * tiltAt i (key e)) *
      (2*((a.val:ℝ)-b.val)^2-1) := by
  rw [h.eq_power H,per_copy g]
  simp only [idx,copy,tiltAt]
  ring

omit [NeZero m] in
theorem square_one (a b : Fin m) (h : a ≠ b) : 1 ≤ 2*((a.val:ℝ)-b.val)^2-1 := by
  rcases lt_or_gt_of_ne h with l|l
  · have t : (a.val:ℝ)+1 ≤ b.val := by exact_mod_cast (show a.val+1≤b.val from l)
    nlinarith
  have t : (b.val:ℝ)+1 ≤ a.val := by exact_mod_cast (show b.val+1≤a.val from l)
  nlinarith

theorem Good.forward (h : Good s δ) (H : Band s δ τ m) (v : 0 < τ) (p : Particle m) (D : Disk m) :
    if blocks D p then diff (nodeAt s δ τ (.inl p)) (nodeAt s δ τ (.inr D)) ≤ -(τ^3)
    else τ^3 ≤ diff (nodeAt s δ τ (.inl p)) (nodeAt s δ τ (.inr D)) := by
  by_cases t : contact (idx D) p.1
  · obtain ⟨i,a⟩ := p
    rcases D with ⟨e,b⟩|u
    · change contact (key e) i at t
      have q : τ < ratioAt s δ i (key e) (localArgs τ a b)*tiltAt i (key e) :=
        (H a b).tip i (key e)
      have y := mul_le_mul_of_nonneg_left q.le (sq_nonneg τ)
      rw [←pow_succ] at y
      split
      next l =>
        rw [h.at_copy H t,(singleton e t).mp l,sub_self,zero_pow (by decide : 2 ≠ 0),
          mul_zero,zero_sub,mul_neg_one]
        rw [(singleton e t).mp l] at y
        exact neg_le_neg y
      next l =>
        rw [h.at_copy H t]
        exact y.trans (le_mul_of_one_le_right ((pow_nonneg v.le 3).trans y) (square_one _ _ (mt (singleton e t).mpr l)))
    exact False.elim (basic _ t)
  have k := (H p.2 (copy D)).test p.1 (idx D) t
  simp only [candidate,demand,blocks,t,false_and,or_false,localArgs] at k ⊢
  split at k <;> simp_all only [↓reduceIte] <;> exact k.le

end
end EpsNets3D.Transversals.Cluster
