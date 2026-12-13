module

public import EpsNetsAnalysis.Transversals.Grid.Left
public import EpsNetsAnalysis.Transversals.Grid.Partition

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

variable {α ρ : Type} {R : ρ → α → Prop} {x : Label → α} {L : Finset Label}

theorem avoid (rep : Represents R d x) (D : 2*q ≤ 2^d) (l : L ⊆ left d q)
    (N : Finset α) :
    ∃ Q : Finset Cell, ∃ T : Cell → Finset α,
      Q.card = q ∧ (∀ z ∈ Q, ∃ A, T z = (L.image x).filter (R A) ∧ ∀ v ∈ N, v ∈ L.image x → ¬R A v) ∧
      L.card ≤ N.card + ∑ z ∈ Q, (T z).card := by
  let S := L.filter fun i => x i ∈ N
  obtain ⟨Q,a,b,h⟩ := partition D S
  let T := fun z => (L.filter (hit d z)).image x
  have sub : L ⊆ labels d := l.trans (filter_subset _ _)
  refine ⟨Q,T,b,?_,?_⟩
  · intro z u
    obtain ⟨A,g⟩ := rep z (a u)
    refine ⟨A,?_,?_⟩
    · ext v
      constructor
      · intro e
        obtain ⟨i,m,rfl⟩ := mem_image.mp e
        obtain ⟨f,k⟩ := mem_filter.mp m
        exact mem_filter.mpr ⟨mem_image_of_mem _ f,(g i (sub f)).mpr k⟩
      intro e
      obtain ⟨m,k⟩ := mem_filter.mp e
      obtain ⟨i,f,rfl⟩ := mem_image.mp m
      exact mem_image.mpr ⟨i,mem_filter.mpr ⟨f,(g i (sub f)).mp k⟩,rfl⟩
    intro v nv e hv
    obtain ⟨i,m,rfl⟩ := mem_image.mp e
    obtain ⟨w,f⟩ := mem_filter.mp (l m)
    have t := h i w f
    rw [ite_eq_left (show i ∈ S from mem_filter.mpr ⟨m,nv⟩)] at t
    exact (card_pos.mpr ⟨z,mem_filter.mpr ⟨u,(g _ w).mp hv⟩⟩).ne' t
  have cover : L.image x ⊆ N ∪ Q.biUnion T := by
    intro v e
    obtain ⟨i,m,rfl⟩ := mem_image.mp e
    by_cases t : x i ∈ N
    · exact mem_union_left _ t
    obtain ⟨w,f⟩ := mem_filter.mp (l m)
    have g := h i w f
    rw [ite_eq_right (show i ∉ S from fun b => t (mem_filter.mp b).2)] at g
    obtain ⟨z,u⟩ := card_pos.mp (g.symm ▸ Nat.zero_lt_one)
    obtain ⟨k,y⟩ := mem_filter.mp u
    exact mem_union_right _ (mem_biUnion.mpr ⟨z,k,mem_image.mpr ⟨_,mem_filter.mpr ⟨m,y⟩,rfl⟩⟩)
  rw [←card_image_of_injOn (show Set.InjOn x ↑L from rep.inj.mono sub)]
  exact (card_le_card cover).trans ((card_union_le ..).trans (Nat.add_le_add_left card_biUnion_le _))

theorem strict_lower (rep : Represents R d x) (D : 2*q ≤ 2^d) (l : L ⊆ left d q)
    {ε : ℝ} {N : Finset α} (net : StrongNet R ε (L.image x) N) :
    L.card*(1-ε*q) ≤ (N.card:ℝ) := by
  obtain ⟨Q,T,b,h,p⟩ := avoid rep D l N
  have g (z) (u : z ∈ Q) : ((T z).card:ℝ) ≤ ε*L.card := by
    obtain ⟨A,e,f⟩ := h z u
    rw [e,←card_image_of_injOn (show Set.InjOn x ↑L from rep.inj.mono (l.trans (filter_subset _ _)))]
    by_contra! r
    obtain ⟨v,m,y⟩ := net.2 _ r
    exact f v m (net.1 m) y
  have cap := sum_le_sum g
  rw [sum_const,b,nsmul_eq_mul] at cap
  have a : (L.card:ℝ) ≤ N.card + ∑ z ∈ Q, ((T z).card:ℝ) := by exact_mod_cast p
  linarith

theorem integer_lower (rep : Represents R d x) (D : 2*q ≤ 2^d) (l : L ⊆ left d q)
    {r : ℕ} {N : Finset α} (net : StrongNetAtLeast R ((r:ℝ)/(L.image x).card) (L.image x) N) :
    L.card ≤ N.card + (r-1)*q := by
  by_cases ne : L.Nonempty
  · obtain ⟨Q,T,b,h,p⟩ := avoid rep D l N
    have a : (0:ℝ) < (L.image x).card := by exact_mod_cast card_pos.mpr (ne.image x)
    have g (z) (u : z ∈ Q) : (T z).card ≤ r-1 := by
      obtain ⟨A,e,f⟩ := h z u
      by_contra! r'
      have w : r ≤ (T z).card := by omega
      rw [e] at w
      obtain ⟨v,m,y⟩ := net.2 A (by rw [div_mul_cancel₀ _ a.ne'];exact_mod_cast w)
      exact f v m (net.1 m) y
    have cap := sum_le_sum g
    rw [sum_const,b,smul_eq_mul,mul_comm] at cap
    exact p.trans (Nat.add_le_add_left cap _)
  simp [not_nonempty_iff_eq_empty.mp ne]

end
end EpsNets3D.Transversals.Grid
