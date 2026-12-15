module

public import EpsNetsAnalysis.Transversals.Proof17.Triangle

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

def Loose (v : A → Space 3) (S : Finset A) := ∀ ⦃i⦄, i ∈ S → ∀ ⦃j⦄, j ∈ S → i ∉ nb v j

def Has (v : A → Space 3) (U : Finset A) (k : ℕ) :=
  ∃ S ⊆ U, k ≤ S.card ∧ Loose v S

def Prev (v : A → Space 3) (k : ℕ) :=
  ∀ t < k, ∀ S : Finset A, 4*t+1 ≤ S.card → Has v S (t+1)

def far (v : A → Space 3) (x : A) := (insert x (nb v x))ᶜ

theorem in_far : y ∈ far v x ↔ y ≠ x ∧ y ∉ nb v x := by
  simp [far]

theorem far_size (v : A → Space 3) (x : A) :
    (far v x).card + (nb v x).card + 1 = Fintype.card A := by
  have t := card_le_univ (insert x (nb v x))
  rw [far,card_compl,card_insert_of_notMem (nself _ _)]
  rw [card_insert_of_notMem (nself _ _)] at t
  omega

theorem loose_one (v : A → Space 3) (i : A) : Loose v {i} := by
  intro j m k n
  rw [mem_singleton.mp m,mem_singleton.mp n]
  exact nself _ _

theorem Loose.join (h : Loose v U) (t : Loose v V)
    (a : ∀ i ∈ U, ∀ j ∈ V, i ∉ nb v j) : Loose v (U ∪ V) := by
  intro i b j c
  rcases mem_union.mp b with m|m <;> rcases mem_union.mp c with l|l
  · exact h m l
  · exact a _ m _ l
  · exact mt rev.mp (a _ l _ m)
  exact t m l

theorem Loose.add (h : Loose v S) (t : ∀ i ∈ S, i ∉ nb v x) : Loose v (insert x S) := by
  rw [← singleton_union]
  exact (loose_one v x).join h (fun _ m i l => by rw [mem_singleton.mp m];exact mt rev.mp (t i l))

theorem Has.take (h : Has v S k) (s : S ⊆ U) : Has v U k := by
  obtain ⟨D,l,b,r⟩ := h
  exact ⟨D,l.trans s,b,r⟩

theorem first (v : A → Space 3) (s : S.Nonempty) : Has v S 1 := by
  obtain ⟨i,m⟩ := s
  exact ⟨{i},singleton_subset_iff.mpr m,by simp,loose_one ..⟩

theorem lacks (t : ¬Has v U (k+1)) (a : x ∈ U) (d : S ⊆ U) (e : S ⊆ far v x) :
    ¬Has v S k := by
  rintro ⟨D,b,n,l⟩
  have f : x ∉ D := fun h => (in_far.mp (e (b h))).1 rfl
  exact t ⟨insert x D,insert_subset a (b.trans d),by rw [card_insert_of_notMem f];omega,
    l.add (fun _ m => (in_far.mp (e (b m))).2)⟩

theorem all_edges (t : ¬Has v U 2) : Clique v U := by
  intro i a j b n
  by_contra g
  exact lacks t b (singleton_subset_iff.mpr a) (singleton_subset_iff.mpr (in_far.mpr ⟨n,g⟩))
    (first v (singleton_nonempty _))

theorem minimum (t : ¬Has v univ (k+1)) (r : Prev v k) (p : 1 ≤ k)
    (n : Fintype.card A = 4*k+1) : MinFour v := by
  intro x
  by_contra! b
  have z := far_size v x
  have h := r (k-1) (by omega) (far v x) (by omega)
  rw [Nat.sub_add_cancel p] at h
  exact lacks t (mem_univ x) (subset_univ _) Subset.rfl h

end
end EpsNets3D.Transversals.Records.Small
