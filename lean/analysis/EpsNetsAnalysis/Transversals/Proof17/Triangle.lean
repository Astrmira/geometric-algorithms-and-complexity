module

public import EpsNetsAnalysis.Transversals.Proof17.Smallest

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem clique3 (h : x ∈ nb v y) (l : z ∈ nb v x) (r : z ∈ nb v y) :
    Clique v {z,x,y} := by
  intro i t j k e
  simp only [mem_insert,mem_singleton] at t k
  rcases t with rfl|rfl|rfl <;> rcases k with rfl|rfl|rfl <;>
    first | contradiction | assumption | apply rev.mp;assumption

theorem triple_card (h : x ∈ nb v y) (l : z ∈ nb v x) (r : z ∈ nb v y) :
    ({z,x,y} : Finset A).card = 3 :=
  card_eq_three.mpr ⟨_,_,_,(in_nb.mp l).1,(in_nb.mp r).1,(in_nb.mp h).1,rfl⟩

theorem common (g : General v univ) (m : 4 ≤ Fintype.card A)
    (h : x ∈ nb v y)
    (r : ∀ D : Finset A, D.card = 3 → Clique v D → x ∈ D → Fan.facet v D) :
    (nb v x ∩ nb v y).card = 2 := by
  have e : nb v x ∩ nb v y = across v {x,y} := by
    apply Subset.antisymm _ (fun _ l => inter_comm (nb v x) (nb v y) ▸ near_across g m h l)
    intro z t
    obtain ⟨i,j⟩ := mem_inter.mp t
    exact mem_filter.mpr ⟨mem_univ _,by simp [(in_nb.mp i).1,(in_nb.mp j).1],
      r _ (triple_card h i j) (clique3 h i j) (by simp)⟩
  rw [e,links g m h]

def MinFour (v : A → Space 3) := ∀ x, 4 ≤ (nb v x).card

theorem Cap.escape (u : Cap v T U) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (s : Narrow v U) (q : MinFour v) (l : y ∈ T) :
    ∃ x ∈ U, x ∉ nb v y := by
  by_contra! h
  obtain ⟨x,t⟩ := u.ne
  have b := common g m (h x t) (fun _ n c d => u.triangle g s n c t d)
  have e : (nb v x).erase y ⊆ nb v x ∩ nb v y := by
    intro z k
    obtain ⟨i,j⟩ := mem_erase.mp k
    refine mem_inter.mpr ⟨j,?_⟩
    by_cases a : z ∈ T
    · exact u.edges a l i
    exact h z (by
      by_contra f
      exact u.block g t (mem_compl.mpr (by simp [a,f])) (rev.mp j))
  have z := card_le_card e
  rw [b,card_erase_of_mem (rev.mp (h x t))] at z
  have := q x
  omega

def Whole (v : A → Space 3) := ¬∃ S, Rim v S

theorem Whole.two (s : Whole v) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (h : x ∈ nb v y) : (nb v x ∩ nb v y).card = 2 :=
  common g m h fun D n c _ => Classical.byContradiction fun r => s ⟨D,n,c,r⟩

theorem Whole.clique (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (m : 5 ≤ Fintype.card A) (t : Clique v T) : T.card ≤ 3 := by
  by_contra! k
  obtain ⟨D,d,n⟩ := exists_subset_card_eq (show 4 ≤ T.card from k)
  suffices l : ∀ i ∈ D, Fan.facet v (D.erase i) by
    have := tetra g e n l;omega
  intro i u
  by_contra b
  exact s ⟨D.erase i,by rw [card_erase_of_mem u,n],fun _ a _ c =>
    t (d (mem_erase.mp a).2) (d (mem_erase.mp c).2),b⟩

end
end EpsNets3D.Transversals.Records.Small
