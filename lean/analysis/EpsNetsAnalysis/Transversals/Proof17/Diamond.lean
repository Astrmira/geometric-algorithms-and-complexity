module

public import EpsNetsAnalysis.Transversals.Proof17.Partners

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem Pairing.symm (t : Pairing v S x y) (m : x ∈ S)
    (l : (S ∩ nb v x).card = 3) (r : (S ∩ nb v y).card = 3) :
    Pairing v S y x := by
  have p := mem_inter.mpr ⟨m,rev.mp (mem_inter.mp t.1).2⟩
  have h : (S ∩ nb v x).erase y ⊆ (S ∩ nb v y).erase x := by
    intro z e
    obtain ⟨a,b⟩ := mem_erase.mp e
    exact mem_erase.mpr ⟨(in_nb.mp (mem_inter.mp b).2).1,
      mem_inter.mpr ⟨(mem_inter.mp b).1,t.2 z b a⟩⟩
  have eq := eq_of_subset_of_card_le h (by rw [card_erase_of_mem p,card_erase_of_mem t.1,l,r])
  exact ⟨p,fun _ b a =>
    (mem_inter.mp (mem_erase.mp (eq.ge (mem_erase.mpr ⟨a,b⟩))).2).2⟩

/-- 三正则诱导子图中，每个顶点若能与一个邻点共享其余两个邻点，就会出现四团。 -/
theorem diamond (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (m : 5 ≤ Fintype.card A) (l : S.Nonempty)
    (n : ∀ i ∈ S, (S ∩ nb v i).card = 3)
    (f : ∀ i ∈ S, ∃ j, Pairing v S i j) : False := by
  obtain ⟨p,u⟩ := l
  obtain ⟨q,t⟩ := f p u
  obtain ⟨c,h⟩ := mem_inter.mp t.1
  have r : ((S ∩ nb v p).erase q).card = 2 := by rw [card_erase_of_mem t.1,n p u]
  obtain ⟨i,j,d,b⟩ := card_eq_two.mp r
  have z (k) (a : k ∈ ({i,j} : Finset A)) :
      k ∈ S ∩ nb v p ∧ k ∈ nb v q := by
    obtain ⟨l,o⟩ := mem_erase.mp (show k ∈ (S ∩ nb v p).erase q by rw [b];exact a)
    exact ⟨o,t.2 k o l⟩
  obtain ⟨y,w⟩ := z i (by simp)
  obtain ⟨y',w'⟩ := z j (by simp)
  obtain ⟨a,l⟩ := mem_inter.mp y
  obtain ⟨a',l'⟩ := mem_inter.mp y'
  have no := s.no_four g e m h l l' w w'
  obtain ⟨k,kp⟩ := f i a
  have si := kp.symm a (n i a) (n _ (mem_inter.mp kp.1).1)
  by_cases pk : p = k
  · subst k
    exact no (si.2 j y' d.symm)
  have pk' := rev.mp (kp.2 p (mem_inter.mpr ⟨u,rev.mp l⟩) pk)
  by_cases qk : q = k
  · subst k
    exact no (si.2 j (mem_inter.mpr ⟨a',w'⟩) d.symm)
  have t' := mem_erase.mpr ⟨Ne.symm qk, mem_inter.mpr ⟨(mem_inter.mp kp.1).1,pk'⟩⟩
  rw [b,mem_insert,mem_singleton] at t'
  have ki := (mem_inter.mp kp.1).2
  exact no (t'.resolve_left (in_nb.mp ki).1 ▸ ki)

theorem Whole.five (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 13) (q : ∀ i, 5 ≤ (nb v i).card) : Has v univ 4 := by
  by_contra t
  obtain ⟨x,d,r⟩ := regular_exception g e n q
  have f := s.tight g e n d r t
  have u : (far v x).Nonempty := card_pos.mp (by have := far_size v x;omega)
  exact diamond s g e (by omega) u (fun i l => (f.inner i l).2)
    (fun _ l => f.pair s g (by omega) l)

end
end EpsNets3D.Transversals.Records.Small
