module

public import EpsNetsAnalysis.Transversals.Polyhedral.Kernel
public import EpsNetsAnalysis.Transversals.Polyhedral.Extra

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]

variable {P : I → Form E} {s u : Finset I} {i : I} {x y c : E} {d : ℕ}


def Full (P : I → Form E) := ∀ x,(∀ i,P i x=0) → x=0

def UnitAt (P : I → Form E) (c : E) := ∀ i,P i c=1

def Vertex (P : I → Form E) (i : I) := ∃ x : E,∀ j,j ≠ i → P i x < P j x

/-- 零超平面给出的全部接触标号。 -/
structure Touch (P : I → Form E) (s : Finset I) (x : E) : Prop where
  nonneg : ∀ i,0 ≤ P i x
  hit : ∀ i,P i x=0 ↔ i ∈ s

structure Wall (P : I → Form E) (s : Finset I) (x : E) : Prop extends Touch P s x where
  proper : x ≠ 0
  rigid : ∀ y,(∀ i ∈ s,P i y=0) → ∃ t : ℝ,y=t • x

def Facet (P : I → Form E) (s : Finset I) := ∃ x,Wall P s x

def Hits (P : I → Form E) (u : Finset I) :=
  ∀ s,Facet P s → ∃ i ∈ s,i ∈ u

theorem Touch.strict (a : Touch P s x) (e : i ∉ s) : 0 < P i x :=
  lt_of_le_of_ne (a.nonneg i) (Ne.symm (mt (a.hit i).mp e))

theorem Touch.zero (a : Touch P s x) (e : i ∈ s) : P i x=0 := (a.hit i).mpr e

theorem Touch.eval (a : Touch P s x) : evaluate P s x=0 :=
  funext fun i => a.zero i.property

theorem Wall.line (a : Wall P s x) : UniqueLine (evaluate P s) x :=
  fun y e => a.rigid y (fun i t => congrFun e ⟨i,t⟩)

theorem Wall.maximal (a : Wall P s x) (t : Touch P u y) (b : y ≠ 0)
    (m : s ⊆ u) : s=u := by
  obtain ⟨r,rfl⟩ := a.rigid y (fun _ g => t.zero (m g))
  have r0 : r ≠ 0 := fun h => b (by rw [h,zero_smul])
  refine Subset.antisymm m ?_
  intro i e
  have z := t.zero e
  rw [map_smul,smul_eq_mul] at z
  exact (a.hit i).mp ((mul_eq_zero.mp z).resolve_left r0)

theorem vertices_injective (h : ∀ i,Vertex P i) : Function.Injective P := by
  intro i j e
  by_contra m
  obtain ⟨x,w⟩ := h i
  exact (w j (Ne.symm m)).ne (congrArg (fun z : Form E => z x) e)

variable [FiniteDimensional ℝ E]

omit [FiniteDimensional ℝ E] in
theorem Wall.size (a : Wall P s x) : finrank ℝ E ≤ s.card+1 := by
  obtain ⟨g,b⟩ := one_form a.proper
  simpa [finrank_prod,finrank_pi] using LinearMap.finrank_le_finrank_of_injective (pin b a.line)

theorem Wall.fits (a : Wall P s x) (m : s.card+1=finrank ℝ E) : Fit P s :=
  fit_iff.mpr ((one_kernel a.proper a.eval (by simpa using m.symm)).mp a.line)

theorem wall_of_fit (a : Touch P s x) (b : x ≠ 0) (g : Fit P u)
    (h : u ⊆ s) (e : u.card+1=finrank ℝ E) : Wall P s x := by
  have w : evaluate P u x=0 := funext fun i => a.zero (h i.property)
  have l := (one_kernel b w (by simpa using e.symm)).mpr (fit_iff.mp g)
  exact ⟨a,b,fun y z => l y (funext fun i => z i (h i.property))⟩

omit [FiniteDimensional ℝ E] in
theorem Full.of_wall (a : Wall P s x) (e : ∃ i,i ∉ s) : Full P := by
  intro y h
  obtain ⟨i,t⟩ := e
  obtain ⟨r,rfl⟩ := a.rigid y (fun i _ => h i)
  have z := h i
  rw [map_smul,smul_eq_mul] at z
  rw [(mul_eq_zero.mp z).resolve_right (a.strict t).ne',zero_smul]

end
end EpsNets3D.Transversals.Polyhedral
