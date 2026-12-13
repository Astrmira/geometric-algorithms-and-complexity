module

public import EpsNetsAnalysis.Transversals.ClusterBits.Safe
public import EpsNetsAnalysis.Transversals.Cluster.Rational
public import EpsNetsAnalysis.Transversals.Rounding.Scale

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

structure Clear (B : ℝ) (f : Node m → Space 3) : Prop where
  pos : 1 ≤ B
  size : ∀ i, ‖f i‖ ≤ B
  group : ∀ i j,(B⁻¹)^3 ≤ diff (f (.inl i)) (f (.inl j))
  forward : ∀ i D, if blocks D i then diff (f (.inl i)) (f (.inr D)) ≤ -((B⁻¹)^3)
    else (B⁻¹)^3 ≤ diff (f (.inl i)) (f (.inr D))
  back : ∀ D i, diff (f (.inr D)) (f (.inl i)) ≤ -((B⁻¹)^3)
  opposite : ∀ D F, sign D ≠ sign F → diff (f (.inr D)) (f (.inr F)) ≤ -((B⁻¹)^3)

omit [NeZero m] in
theorem Clear.round (h : Clear B f) : Strict (Round.rounded (Round.budget 3 B) ∘ f) := by
  have e (i j) := Round.signs h.pos (h.size i) (h.size j)
  refine ⟨fun i j => (e _ _).1 (h.group i j),?_,fun D i => (e _ _).2 (h.back D i),
    fun D F g => (e _ _).2 (h.opposite D F g)⟩
  intro i D
  have a := h.forward i D
  split
  next k =>
    rw [ite_eq_left k] at a
    exact (e _ _).2 a
  next k =>
    rw [ite_eq_right k] at a
    exact (e _ _).1 a

def nodeAt (s δ τ : ℝ) : Node m → Space 3 :=
  embed (point τ) (test τ) s δ

def localArgs (τ : ℝ) (a b : Fin m) : Triple := (τ*a.val,τ*b.val,τ)

def Band (s δ τ : ℝ) (m : ℕ) := ∀ a b : Fin m,Safe s δ (localArgs τ a b)

theorem target_index (D : Disk m) (τ : ℝ) :
    pert (idx D) (τ*(copy D).val) τ = test τ D := by
  apply eq_pert
  intro e a h
  subst D
  rfl

omit [NeZero m] in
theorem candidate (s δ τ : ℝ) (p : Particle m) :
    nodeAt s δ τ (.inl p) = centerAt s δ p.1 (τ*p.2.val) := rfl

theorem demand (s δ τ : ℝ) (D : Disk m) :
    nodeAt s δ τ (.inr D) = targetAt s δ (idx D) (τ*(copy D).val) τ := by
  rw [targetAt,target_index]
  rfl

end
end EpsNets3D.Transversals.Cluster
