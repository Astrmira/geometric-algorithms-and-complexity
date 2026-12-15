module

public import Mathlib.GroupTheory.Perm.Cycle.Basic
public import EpsNetsAnalysis.Transversals.Remaining.Crossing

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {O V : Type} {v : O → V}

structure Rotation (v : O → V) where
  perm : Perm O
  stays : ∀ x, v (perm x) = v x
  reaches : ∀ x y, v x = v y → ∃ n : ℕ, (perm ^ n) x = y

-- 允许任意出现次序。每个变量的出现集合上选一个轮换，再拼成总置换。
theorem rotations [Fintype O] (v : O → V) : Nonempty (Rotation v) := by
  let A := fun i => univ.filter (fun x => v x = i)
  choose p h _ using fun i => exists_cycleOn (A i)
  let f := fun x => p (v x) x
  have st (x : O) : v (f x) = v x := by
    have b : x ∈ A (v x) := by simp [A]
    exact (mem_filter.mp ((h _).apply_mem_iff.mpr b : f x ∈ A (v x))).2
  have inj : Function.Injective f := by
    intro x y e
    have w : v x = v y := by rw [← st x,e,st]
    apply (p (v y)).injective
    conv_lhs => rw [← w]
    exact e
  let σ := Equiv.ofBijective f (Finite.injective_iff_bijective.mp inj)
  have z (x : O) (n : ℕ) : v ((σ ^ n) x) = v x ∧ (σ ^ n) x = ((p (v x)) ^ n) x := by
    induction n with
    | zero => simp
    | succ n ih =>
      rw [pow_succ',pow_succ',Equiv.Perm.mul_apply,Equiv.Perm.mul_apply]
      refine ⟨(st _).trans ih.1,?_⟩
      change p (v ((σ ^ n) x)) ((σ ^ n) x) = _
      rw [ih.1,ih.2]
  refine ⟨⟨σ,st,?_⟩⟩
  intro x y e
  obtain ⟨n,_,eq⟩ := (h (v x)).exists_pow_eq
    (show x ∈ A (v x) by simp [A]) (show y ∈ A (v x) by simp [A,e])
  exact ⟨n,(z x n).2.trans eq⟩

theorem orbit {σ : Perm O} (P : O → Prop) (step : ∀ x, P x → P (σ x))
    (x : O) (px : P x) (n : ℕ) : P ((σ^n) x) := by
  induction n with
  | zero => simpa
  | succ n h =>
    rw [pow_succ',Equiv.Perm.mul_apply]
    exact step _ h

end
end EpsNets3D.Transversals.CheckRows
