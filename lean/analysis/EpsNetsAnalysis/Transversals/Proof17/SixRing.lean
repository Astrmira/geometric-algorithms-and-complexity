module

public import EpsNetsAnalysis.Transversals.Proof17.FiveMinimum

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

/-- 六个邻点中删掉任意指定的一个，仍有互不相邻的三个顶点。 -/
theorem Whole.six (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (m : 5 ≤ Fintype.card A) (n : (nb v x).card = 6) (l : i ∈ nb v x) :
    Has v ((nb v x).erase i) 3 := by
  have r := s.two g (by omega) (rev.mp l)
  obtain ⟨y,z,yz,u,p,a,b⟩ := onto_ring r
  have h := s.no_four g e m l u p a b
  let W := nb v x
  let D := (W ∩ nb v y) ∪ (W ∩ nb v z)
  have d : i ∈ (W ∩ nb v y) ∩ (W ∩ nb v z) :=
    mem_inter.mpr ⟨mem_inter.mpr ⟨l,rev.mp a⟩,mem_inter.mpr ⟨l,rev.mp b⟩⟩
  have f : D.card ≤ 3 := by
    have t := card_union_add_card_inter (W ∩ nb v y) (W ∩ nb v z)
    have q := card_pos.mpr (show ((W ∩ nb v y) ∩ (W ∩ nb v z)).Nonempty from ⟨i,d⟩)
    have c : (W ∩ nb v y).card = 2 := s.two g (by omega) (rev.mp u)
    have k : (W ∩ nb v z).card = 2 := s.two g (by omega) (rev.mp p)
    unfold D;omega
  have t : (insert y (insert z D)).card < (nb v x).card := by
    have := card_insert_le z D
    have := card_insert_le y (insert z D)
    omega
  obtain ⟨j,w,k⟩ := exists_mem_notMem_of_card_lt_card t
  simp only [mem_insert,not_or] at k
  obtain ⟨jy,jz,jd⟩ := k
  have ji : j ≠ i := fun t => jd (mem_union_left _ (t ▸ (mem_inter.mp d).1))
  have w1 : j ∉ nb v y := fun r => jd (mem_union_left _ (mem_inter.mpr ⟨w,r⟩))
  have w2 : j ∉ nb v z := fun r => jd (mem_union_right _ (mem_inter.mpr ⟨w,r⟩))
  have r1 : Loose v {y,z} :=
    (loose_one v z).add (fun _ t => by rw [mem_singleton.mp t];exact h)
  refine ⟨{j,y,z},insert_subset (mem_erase.mpr ⟨ji,w⟩) (insert_subset
    (mem_erase.mpr ⟨(in_nb.mp a).1,u⟩) (singleton_subset_iff.mpr
      (mem_erase.mpr ⟨(in_nb.mp b).1,p⟩))),?_,r1.add ?_⟩
  · exact (card_eq_three.mpr ⟨_,_,_,jy,jz,yz,rfl⟩).ge
  intro k t
  rw [rev]
  simp only [mem_insert,mem_singleton] at t
  rcases t with rfl|rfl <;> assumption

theorem Whole.at_least_two (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (m : 5 ≤ Fintype.card A) (n : (nb v x).card = 6) (t : ¬Has v univ 4)
    (l : b ∈ far v x) : 2 ≤ into v (nb v x) b := by
  by_contra! h
  have f : ∃ i ∈ nb v x, nb v x ∩ nb v b ⊆ {i} := by
    by_cases q : (nb v x ∩ nb v b).Nonempty
    · obtain ⟨i,p⟩ := card_eq_one.mp (show (nb v x ∩ nb v b).card = 1 by
        have := card_pos.mpr q;unfold into at h;omega)
      exact ⟨i,(mem_inter.mp (show i ∈ nb v x ∩ nb v b by rw [p];simp)).1,p.le⟩
    obtain ⟨i,u⟩ := card_pos.mp (show 0 < (nb v x).card by omega)
    exact ⟨i,u,fun j r => (q ⟨j,r⟩).elim⟩
  obtain ⟨i,a,p⟩ := f
  refine lacks t (mem_univ b) (subset_univ _) ?_ (s.six g e m n a)
  intro j y
  obtain ⟨r,u⟩ := mem_erase.mp y
  exact in_far.mpr ⟨fun t => (in_far.mp l).2 (t ▸ u),fun c =>
    r (mem_singleton.mp (p (mem_inter.mpr ⟨u,c⟩)))⟩

end
end EpsNets3D.Transversals.Records.Small
