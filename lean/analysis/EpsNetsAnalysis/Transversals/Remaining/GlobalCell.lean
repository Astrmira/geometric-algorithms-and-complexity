module

public import EpsNetsAnalysis.Transversals.Remaining.LinkSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

theorem stripe_inside {t : T} {v : CellV g} {e : E} {l : Panel g} {j : Pin}
    (b : stripe G D e l j = group t v) : ∃ a, v=port g a := by
  have pl (q) (h : plug (V:=V) D e q = group t v) : ∃ a, v=port g a := by
    have e0 := congrArg Prod.snd (Sum.inr.inj (Sum.inr.inj h))
    exact ⟨_,e0.symm⟩
  rcases l with j0|i
  · fin_cases j
    · change front (source (G.left e)) (lane e) j0 = _ at b
      cases j0 using Fin.cases <;> simp [source,lane,group] at b
    · change back (source (G.right e)) (lane e) j0 = _ at b
      cases j0 using Fin.lastCases <;> simp [source,lane,group] at b
    exact pl (.inl j0) b
  fin_cases j
  · cases b
  · exact pl (.inr (i,true)) b
  exact pl (.inr (i,false)) b

variable {S : Finset (Row E T g)}

def localRows (S : Finset (Row E T g)) (t : T) :=
  univ.filter fun r => Sum.inr (t,r) ∈ S

theorem from_global {t : T} {r : CellE g} {j : Pin}
    (u : Shared (matrix G D) S (.inr (t,r)) j) :
    openSlot (localRows S t) r j := by
  obtain ⟨b,m,n,a,e⟩ := u
  rcases b with ⟨d,l⟩|⟨q,z⟩
  · exact .inr (stripe_inside G D (t:=t) (l:=l) (e:=d) (j:=a) e)
  have p := Sum.inr.inj (Sum.inr.inj e)
  have i : q=t := congrArg Prod.fst p
  subst q
  exact .inl ⟨z,mem_filter.mpr ⟨mem_univ _,m⟩,fun k => n (by rw [k]),
    a,congrArg Prod.snd p⟩

theorem global_empty (m : S.card < g) (a : ∀ r ∈ S, Active (matrix G D) S r)
    (t : T) (y : CellE g) : Sum.inr (t,y) ∉ S := by
  have b : (localRows S t).card ≤ S.card :=
    card_le_card_of_injOn (fun z => .inr (t,z)) (fun _ k => (mem_filter.mp k).2)
      (fun _ _ _ _ e => congrArg Prod.snd (Sum.inr.inj e))
  have h : localRows S t = ∅ := by
    apply cell_empty (b.trans_lt m)
    intro z v
    obtain ⟨i,j,n,u,w⟩ := a _ (mem_filter.mp v).2
    exact ⟨i,j,n,from_global G D u,from_global G D w⟩
  intro p
  have u : y ∈ localRows S t := mem_filter.mpr ⟨mem_univ _,p⟩
  rw [h] at u
  exact notMem_empty _ u

end
end EpsNets3D.Transversals.LongGap
