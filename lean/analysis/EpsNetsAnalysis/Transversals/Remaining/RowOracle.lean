module

public import EpsNetsAnalysis.Transversals.Remaining.TwoTables

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

variable {I J : Type} {d : Data I J} {T : Finset J} {U S : Finset I}

def Data.listing (d : Data I J) (p : I → ℕ) (U : Finset I) (T : Finset J) :=
  insert ∅ ((U ×ˢ U).image fun q => d.both p U T q.1 q.2)

theorem Data.length (d : Data I J) (p : I → ℕ) (U : Finset I) (T : Finset J) :
    (d.listing p U T).card ≤ U.card^2+1 := by
  refine (card_insert_le _ _).trans (Nat.add_le_add_right (card_image_le.trans ?_) _)
  rw [card_product,sq]

def Data.select (d : Data I J) (p : I → ℕ) (U : Finset I) (T : Finset J) :=
  best d.score p U T (d.listing p U T)

theorem Data.minimum (p : I → ℕ) (a : Okay d.score U S T) :
    Okay d.score U (d.select p U T) T ∧ pay p (d.select p U T) ≤ pay p S := by
  rcases S.eq_empty_or_nonempty with e|s
  · exact winner p (by rw [e];exact mem_insert_self _ _) a
  obtain ⟨l,ml,b⟩ := exists_min_image S d.b s
  obtain ⟨u,mu,c⟩ := exists_max_image S d.b s
  have x : Extreme d l u S := fun i m => ⟨b i m,c i m⟩
  obtain ⟨h,q⟩ := x.best a ml mu p
  have e : d.both p U T l u ∈ d.listing p U T :=
    mem_insert_of_mem (mem_image.mpr ⟨(l,u),mem_product.mpr ⟨a.1 ml,a.1 mu⟩,rfl⟩)
  have f := winner p e h
  exact ⟨f.1,f.2.trans q⟩

end
end EpsNets3D.Transversals.HalfPrice
