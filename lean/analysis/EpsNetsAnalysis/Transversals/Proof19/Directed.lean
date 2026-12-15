module

public import EpsNetsAnalysis.Transversals.Proof19.CoreTransfer

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : V → Space d} {s : V}

abbrev Dest (s : V) := {t : V // s ≠ t}
abbrev Demands (V : Type) := Σ s : V, Dest s

def step (x : V → Space d) (s y z : V) := dist (x y) (x z) < dist (x s) (x z)

def outgoing (x : V → Space d) (s y : V) (z : Dest s) := step x s y z.val

def directed (x : V → Space d) (e : V × V) (z : Demands V) :=
  e.1 = z.1 ∧ outgoing x z.1 e.2 z.2

theorem direct (g : Function.Injective x) (s : V) (z : Dest s) :
    outgoing x s z.val z := by
  unfold outgoing step
  rw [dist_self]
  exact dist_pos.mpr (g.ne z.property)

theorem feasible (g : Function.Injective x) : Solvable (directed x) :=
  fun z => ⟨(z.1,z.2.val),rfl,direct g _ _⟩

def layer [Fintype V] (B : Finset (V × V)) (s : V) := univ.filter fun y => (s,y) ∈ B

@[simp] theorem in_layer [Fintype V] {B : Finset (V × V)} {y : V} :
    y ∈ layer B s ↔ (s,y) ∈ B := by simp [layer]

theorem layer_ok [Fintype V] {B : Finset (V × V)} (h : Cover (directed x) B) (s : V) :
    Cover (outgoing x s) (layer B s) := by
  intro j
  obtain ⟨⟨u,y⟩,b,p,q⟩ := h ⟨s,j⟩
  change u = s at p
  subst u
  exact ⟨y,in_layer.mpr b,q⟩

def pack [Fintype V] (p : V → Finset V) :=
  univ.filter fun e : V × V => e.2 ∈ p e.1

@[simp] theorem in_pack [Fintype V] {p : V → Finset V} {e : V × V} :
    e ∈ pack p ↔ e.2 ∈ p e.1 := by simp [pack]

theorem pack_ok [Fintype V] {p : V → Finset V} (h : ∀ s, Cover (outgoing x s) (p s)) :
    Cover (directed x) (pack p) := by
  rintro ⟨s,z⟩
  obtain ⟨y,b,u⟩ := h s z
  exact ⟨(s,y),in_pack.mpr b,rfl,u⟩

end
end EpsNets3D.Transversals.Hard.Tower
