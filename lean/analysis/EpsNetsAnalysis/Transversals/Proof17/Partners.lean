module

public import EpsNetsAnalysis.Transversals.Proof17.SixRing

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

structure Tight (v : A → Space 3) (x : A) : Prop where
  outer : ∀ i ∈ nb v x, (far v x ∩ nb v i).card = 2
  inner : ∀ i ∈ far v x, (nb v x ∩ nb v i).card = 2 ∧ (far v x ∩ nb v i).card = 3

theorem Whole.tight (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 13) (d : (nb v x).card = 6)
    (r : ∀ i ≠ x, (nb v i).card = 5) (t : ¬Has v univ 4) : Tight v x := by
  have h (i) (a : i ∈ nb v x) : into v (far v x) i = 2 := by
    have l := s.ring_deg g (by omega) a
    rw [r i (in_nb.mp a).1] at l;omega
  have b := far_size v x
  have k : (∑ _i ∈ far v x, 2) = ∑ i ∈ far v x, into v (nb v x) i := by
    rw [across_sum,sum_const_nat h,sum_const,smul_eq_mul]
    omega
  have q := (sum_eq_sum_iff_of_le (fun _ l => s.at_least_two g e (by omega) d t l)).mp k
  refine ⟨h,fun i l => ⟨(q i l).symm,?_⟩⟩
  have f := parts_deg v x i
  rw [r i (in_far.mp l).1,ite_eq_right (mt rev.mpr (in_far.mp l).2),← q i l] at f
  change into v (far v x) i = 3
  omega

def Pairing (v : A → Space 3) (B : Finset A) (x y : A) :=
  y ∈ B ∩ nb v x ∧ ∀ z ∈ B ∩ nb v x, z ≠ y → z ∈ nb v y

theorem Tight.pair (f : Tight v x) (s : Whole v) (g : General v univ)
    (m : 4 ≤ Fintype.card A) (l : b ∈ far v x) :
    ∃ y, Pairing v (far v x) b y := by
  obtain ⟨two,three⟩ := f.inner b l
  obtain ⟨i,j,_,a⟩ := card_eq_two.mp two
  have p (k) (h : k ∈ nb v x ∩ nb v b) :
      ((far v x ∩ nb v k).erase b).card = 1 := by
    obtain ⟨r,q⟩ := mem_inter.mp h
    rw [card_erase_of_mem (mem_inter.mpr ⟨l,rev.mp q⟩),f.outer k r]
  let D := (far v x ∩ nb v i).erase b ∪ (far v x ∩ nb v j).erase b
  have u : D.card < (far v x ∩ nb v b).card := by
    have t := card_union_le ((far v x ∩ nb v i).erase b) ((far v x ∩ nb v j).erase b)
    rw [p i (by simp [a]),p j (by simp [a])] at t
    unfold D;omega
  obtain ⟨y,z,w⟩ := exists_mem_notMem_of_card_lt_card u
  obtain ⟨r,q⟩ := mem_inter.mp z
  have h : nb v y ∩ nb v b ⊆ (far v x ∩ nb v b).erase y := by
    intro k t
    obtain ⟨l₁,l₂⟩ := mem_inter.mp t
    refine mem_erase.mpr ⟨(in_nb.mp l₁).1,mem_inter.mpr ⟨in_far.mpr ⟨?_,?_⟩,l₂⟩⟩
    · exact fun e => (in_far.mp l).2 (rev.mp (e ▸ l₂))
    intro o
    have c := mem_inter.mpr ⟨o,l₂⟩
    rw [a,mem_insert,mem_singleton] at c
    have e := mem_erase.mpr ⟨(in_nb.mp q).1,mem_inter.mpr ⟨r,rev.mp l₁⟩⟩
    rcases c with rfl|rfl
    · exact w (mem_union_left _ e)
    exact w (mem_union_right _ e)
  have t := eq_of_subset_of_card_le h (by rw [card_erase_of_mem z,three,s.two g m q])
  refine ⟨y,z,fun k a r => ?_⟩
  exact (mem_inter.mp (t ▸ (mem_erase.mpr ⟨r,a⟩) : k ∈ nb v y ∩ nb v b)).1

end
end EpsNets3D.Transversals.Records.Small
