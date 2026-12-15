module

public import EpsNetsAnalysis.Transversals.Remaining.PortCell

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def openSlot (S : Finset (CellE g)) (r : CellE g) (j : Pin) :=
  Shared (cell g) S r j ∨ ∃ a, cell g r j = port g a

def crowded (S : Finset (CellE g)) :=
  ∀ r ∈ S, ∃ i j, i ≠ j ∧ openSlot S r i ∧ openSlot S r j

def page (a : Option Pin) (r : Hole g) : CellE g :=
  match a with
  | none => .inl r
  | some i => baseRow i r.val

def printed (a : Option Pin) (v : Side g) : CellV g :=
  match a with
  | none => .inl v
  | some i => node i v

theorem page_hit (a : Option Pin) (r : Hole g) (j : Pin) :
    cell g (page a r) j = printed a (wire g r.val j) := by
  cases a with
  | none => rfl
  | some i => simp [cell,page,printed,baseRow,node,splitCheck,r.property]

theorem printed_inj (a : Option Pin) : Function.Injective (printed (g:=g) a) := by
  intro v w u
  cases a <;> simpa [printed,node] using u

theorem page_inj (a : Option Pin) : Function.Injective (page (g:=g) a) := by
  intro v w u
  cases a with
  | none => exact Sum.inl.inj u
  | some i => exact Subtype.ext (by simpa [page,baseRow] using u)

theorem printed_ne (a : Option Pin) (v : Side g) (i : Pin) :
    printed a v ≠ port g i := by
  cases a <;> simp [printed,node,port]

theorem page_only {a : Option Pin} {v : Side g} (e : ¬ Uses (wire g) (origin g) v)
    {r : CellE g} {j : Pin} (h : cell g r j = printed a v) :
    ∃ t : Hole g, r = page a t ∧ wire g t.val j = v := by
  rcases r with r|⟨i,r|⟨⟩⟩
  · cases a with
    | none => exact ⟨r,rfl,Sum.inl.inj h⟩
    | some i => cases h
  · cases a with
    | none => cases h
    | some l =>
      simp only [printed,node,cell,Sum.inr.injEq,Prod.mk.injEq] at h
      obtain ⟨rfl,y⟩ := h
      unfold splitCheck at y
      split at y
      · cases y
      have w := Sum.inl.inj y
      have n : r ≠ origin g := by intro z;exact e ⟨j,z ▸ w⟩
      exact ⟨⟨r,n⟩,rfl,w⟩
  fin_cases j <;> cases a <;> simp [cell,node,port,printed,knot] at h
  · exact (e ⟨0,h.2⟩).elim
  exact (e ⟨i,h⟩).elim

end
end EpsNets3D.Transversals.LongGap
