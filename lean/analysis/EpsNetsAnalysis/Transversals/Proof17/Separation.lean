module

public import EpsNetsAnalysis.Transversals.Proof17.Spacing

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem Cap.pick (u : Cap v T U) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (s : Narrow v U) (q : MinFour v) (d : D ⊆ Uᶜ) (f : Loose v D) :
    ∃ x ∈ U, Loose v (insert x D) := by
  have p : ∃ x ∈ U, ∀ i ∈ D, i ∈ T → x ∉ nb v i := by
    by_cases r : (T ∩ D).Nonempty
    · obtain ⟨i,l⟩ := r
      obtain ⟨a,b⟩ := mem_inter.mp l
      obtain ⟨x,t,h⟩ := u.escape g m s q a
      refine ⟨x,t,fun j k l => ?_⟩
      have e : i = j := Classical.byContradiction fun n => f b k (u.edges a l n)
      rwa [← e]
    obtain ⟨x,t⟩ := u.ne
    exact ⟨x,t,fun j k l => (r ⟨j,mem_inter.mpr ⟨l,k⟩⟩).elim⟩
  obtain ⟨x,t,h⟩ := p
  refine ⟨x,t,f.add fun i l => mt rev.mp ?_⟩
  by_cases b : i ∈ T
  · exact h i l b
  exact u.block g t (mem_compl.mpr (fun z => (mem_union.mp z).elim b (mem_compl.mp (d l))))

theorem separated (g : General v univ) (m : 4 ≤ Fintype.card A) (r : Prev v k)
    (n : Fintype.card A = 4*k+1) (hi : k ≤ 3) (t : ¬Has v univ (k+1)) :
    Whole v := by
  intro h
  have p : 1 ≤ k := by omega
  have q := minimum t r p n
  obtain ⟨T,U,u,s⟩ := smallest g h
  by_cases l : U.card ≤ 4
  · have b := r (k-1) (by omega) Uᶜ (by rw [card_compl];omega)
    rw [Nat.sub_add_cancel p] at b
    obtain ⟨D,d,c,f⟩ := b
    obtain ⟨x,y,z⟩ := u.pick g m s q d f
    have w : x ∉ D := fun z => mem_compl.mp (d z) y
    exact t ⟨insert x D,subset_univ _,by rw [card_insert_of_notMem w];omega,z⟩
  have e := s u.other
  have a := s.half u
  obtain ⟨D,d,c,f⟩ := r 1 (by omega) U (by omega)
  obtain ⟨B,b,j,y⟩ := r 1 (by omega) (T ∪ U)ᶜ (by omega)
  have z : Disjoint D B := disjoint_left.mpr fun _ i l =>
    mem_compl.mp (b l) (mem_union_right _ (d i))
  exact t ⟨D ∪ B,subset_univ _,by rw [card_union_of_disjoint z];omega,
    f.join y (fun _ i _ l => u.block g (d i) (b l))⟩

end
end EpsNets3D.Transversals.Records.Small
