module

public import EpsNetsAnalysis.Transversals.Treetop.Build

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


abbrev Pair (k : ℕ) := {e : Fin k × Fin k // e.1 < e.2}
def ht (k : ℕ) := Fintype.card (Pair k)
abbrev Leaf (k m t : ℕ) := Fin t × (Pair k → Fin m)
abbrev Sites (k m t : ℕ) := Leaf k m t × Fin k
def block (k m : ℕ) := m^ht k*k

theorem twice (k : ℕ) : 2*ht k = k*k-k := by
  let u : Finset (Fin k × Fin k) := univ.filter (fun e => e.1 < e.2)
  have hi : Function.Injective (Prod.swap : Fin k × Fin k → _) := Prod.swap_injective
  have d : Disjoint u (u.image Prod.swap) := by
    rw [disjoint_left]
    rintro ⟨a,b⟩ g h
    simp [u] at g h
    exact (not_lt_of_ge g.le) h
  have e : (univ : Finset (Fin k)).offDiag = u ∪ u.image Prod.swap := by
    ext ⟨a,b⟩
    simp [u,mem_offDiag]
  have z := card_union_of_disjoint d
  have w : u.card = ht k := (Fintype.card_subtype _).symm
  rw [← e,offDiag_card,card_univ,Fintype.card_fin,card_image_of_injective _ hi,w] at z
  omega

theorem hist (k : ℕ) : 2*ht k+k = k*k := by
  have y : k ≤ k*k := by nlinarith
  have := twice k
  omega

theorem card_leaf (k m t : ℕ) : Fintype.card (Leaf k m t) = t*m^ht k := by
  simp [Leaf,ht]

theorem card_sites (k m t : ℕ) : Fintype.card (Sites k m t) = t*block k m := by
  rw [Fintype.card_prod,card_leaf,Fintype.card_fin,mul_assoc]
  rfl

def replace (i : Leaf k m t) (e : Pair k) (d : Fin m) : Leaf k m t :=
  (i.1,Function.update i.2 e d)

def Line (i j : Leaf k m t) (e : Pair k) : Prop :=
  i.1=j.1 ∧ i.2 e ≠ j.2 e ∧ ∀ f, f ≠ e → i.2 f = j.2 f

theorem replace_sep {i j : Leaf k m t} {e : Pair k} {a b : Fin m}
    (h : replace i e a = replace j e b) : a=b ∧ (i=j ∨ Line i j e) := by
  have r := congrArg Prod.fst h
  have u := congrArg Prod.snd h
  have v (f : Pair k) (ne : f ≠ e) : i.2 f = j.2 f := by
    simpa [replace,ne] using congrFun u f
  refine ⟨by simpa [replace] using congrFun u e,?_⟩
  by_cases c : i.2 e = j.2 e
  · refine .inl (Prod.ext r ?_)
    funext l
    by_cases d : l=e
    · exact d ▸ c
    exact v l d
  exact .inr ⟨r,c,v⟩

theorem projection (s : Finset (Leaf k m t)) (e : Pair k)
    (h : ∀ i ∈ s, ∀ j ∈ s, ¬Line i j e) :
    m*s.card ≤ Fintype.card (Leaf k m t) := by
  let f (a : Fin m × s) := replace a.2.val e a.1
  have g : Function.Injective f := by
    intro a b u
    obtain ⟨v,w⟩ := replace_sep (show replace a.2.val e a.1 = replace b.2.val e b.1 from u)
    exact Prod.ext v (Subtype.ext (w.resolve_right (h _ a.2.property _ b.2.property)))
  simpa using Fintype.card_le_of_injective f g

end Levels

end
end EpsNets3D.Transversals.Treetop
