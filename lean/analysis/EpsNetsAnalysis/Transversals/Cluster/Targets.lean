module

public import EpsNetsAnalysis.Transversals.Cluster.Data

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

abbrev Particle (m : ℕ) := Label × Fin m
abbrev Disk (m : ℕ) := (Arc × Fin m) ⊕ Unit
abbrev Node (m : ℕ) := Particle m ⊕ Disk m

def idx : Disk m → Row
  | .inl (e,_) => key e
  | .inr _ => ordinary

def instanceAt (r : Row) (a : Fin m) : Disk m :=
  if h : r.val < 54 then .inl (⟨r.val,h⟩,a) else .inr ()

def single (d : Disk m) (a : Fin m) : Prop :=
  match d with
  | .inl (_,b) => a=b
  | .inr _ => False

def blocks (d : Disk m) (p : Particle m) :=
  full (idx d) p.1 ∨ (contact (idx d) p.1 ∧ single d p.2)

def sign (d : Disk m) := side (idx d)

structure Spec {m : ℕ} (R : Node m → Node m → Prop) : Prop where
  group : ∀ i j, R (.inl i) (.inl j)
  test : ∀ i d, R (.inl i) (.inr d) ↔ ¬blocks d i
  backwards : ∀ d i, ¬R (.inr d) (.inl i)
  opposite : ∀ d t, R (.inr d) (.inr t) → sign d = sign t

theorem idx_at (r : Row) (a : Fin m) : idx (instanceAt r a) = r := by
  unfold instanceAt
  split
  · rfl
  change (54 : Fin 55)=r
  ext;simp;omega

theorem regular (e : Arc) : key e ≠ ordinary := by
  intro h
  have v : (key e).val=54 := congrArg Fin.val h
  change e.val=54 at v
  omega

theorem basic (i : Label) : ¬contact ordinary i := fun h => h.1 rfl

theorem member (d : Disk m) (p : Particle m) (h : blocks d p) : closed (idx d) p.1 :=
  h.imp id And.left

theorem choose_at (a : Fin m) (h : closed r i) : blocks (instanceAt r a) (i,a) := by
  unfold blocks
  rw [idx_at]
  refine h.imp id fun g => ⟨g,?_⟩
  unfold instanceAt
  split
  · rfl
  exact False.elim (g.1 (by ext;change r.val=54;omega))

theorem occurs (d : Disk m) (a : Fin m) (h : closed (idx d) i) :
    ∃ b : Fin m, blocks d (i,b) := by
  rcases d with ⟨e,b⟩|u
  · exact ⟨b,h.imp id fun g => ⟨g,rfl⟩⟩
  exact ⟨a,Or.inl (h.resolve_right (basic i))⟩

end
end EpsNets3D.Transversals.Cluster
