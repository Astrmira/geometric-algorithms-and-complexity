module

public import EpsNetsAnalysis.Transversals.Fan.Cut

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}


variable {c : Key}

def peak (U : Finset I) (V : I → ℝ) (B H : ℕ) (c : Key) :=
  if h : (side U V B H c).Nonempty then (side U V B H c).sup' h V else 0

def group (U : Finset I) (V : I → ℝ) (B H : ℕ) (c : Key) :=
  (side U V B H c).filter fun p => V p < peak U V B H c

theorem attained (h : (side U V B H c).Nonempty) :
    ∃ p ∈ side U V B H c,V p=peak U V B H c := by
  rw [peak,dite_eq_left h]
  obtain ⟨p,u,v⟩ := exists_max_image (side U V B H c) V h
  exact ⟨p,u,(Finset.le_sup' V u).antisymm (Finset.sup'_le h V v)⟩

theorem below (h : p ∈ side U V B H c) : V p ≤ peak U V B H c := by
  rw [peak,dite_eq_left (show (side U V B H c).Nonempty from ⟨_,h⟩)]
  exact Finset.le_sup' V h

theorem group_sub : group U V B H c ⊆ side U V B H c := filter_subset ..

theorem Split.peak_bounds (s : Split U A V B H c x y) :
    V x ≤ peak U V B H c ∧ peak U V B H c ≤ V y := by
  obtain ⟨p,q,r⟩ := attained ⟨_,s.last⟩
  exact ⟨below s.last,r.symm.trans_le (s.bounds _ q)⟩

end
end EpsNets3D.Transversals.Fan
