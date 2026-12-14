module

public import EpsNetsAnalysis.Transversals.Progress.Limit

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {α β : Type} [DecidableEq α] {L : Finset α} {R A : Finset β} {f : β → Finset α} {t d : ℕ}

-- 只检验至多 t 个见证的邻域，无须全局 Hall 条件。
def Local (R : Finset β) (f : β → Finset α) (t : ℕ) : Prop :=
  ∀ A ⊆ R, A.card ≤ t → A.card ≤ (A.biUnion f).card

def singles (R : Finset β) (f : β → Finset α) := R.filter (fun b => (f b).card = 1)
def taken (R : Finset β) (f : β → Finset α) := (singles R f).biUnion f

theorem Local.sep (h : Local R f t) (ht : 2 ≤ t) :
    (↑(singles R f) : Set β).PairwiseDisjoint f := by
  intro a ha b hb n
  obtain ⟨ma,sa⟩ := mem_filter.mp (show a ∈ singles R f from ha)
  obtain ⟨mb,sb⟩ := mem_filter.mp (show b ∈ singles R f from hb)
  have r := h {a,b} (insert_subset ma (singleton_subset_iff.mpr mb)) (by simpa [n] using ht)
  have j := card_union_add_card_inter (f a) (f b)
  simp [n] at r
  change Disjoint (f a) (f b)
  rw [disjoint_iff_inter_eq_empty,← card_eq_zero]
  omega

theorem Local.ones (h : Local R f t) (ht : 2 ≤ t) (sub : A ⊆ singles R f) :
    (A.biUnion f).card = A.card := by
  have dis : (A : Set β).PairwiseDisjoint f := fun _ m _ q => h.sep ht (sub m) (sub q)
  rw [card_biUnion dis]
  exact (sum_congr rfl (g:=fun _ => 1) (fun x m => (mem_filter.mp (sub m)).2)).trans
    (by simp)

-- 收掉所有私有见证后，一个小反例只需补回实际接触的私有见证。
theorem Local.peel (h : Local R f ((d+1)*t)) (ht : 2 ≤ t)
    (small : ∀ b ∈ R, (f b).card ≤ d) :
    Local (R \ singles R f) (fun b => f b \ taken R f) t := by
  intro A sub size
  let U := A.biUnion f
  let H := (singles R f).filter fun b => f b ⊆ U
  have ha : A ⊆ R := sub.trans sdiff_subset
  have hs : H ⊆ singles R f := filter_subset _ _
  have cap : 2 ≤ (d+1)*t := ht.trans (by nlinarith)
  have eq : H.biUnion f = U ∩ taken R f := by
    ext a
    constructor
    · intro m
      obtain ⟨b,mb,r⟩ := mem_biUnion.mp m
      exact mem_inter.mpr ⟨(mem_filter.mp mb).2 r,mem_biUnion.mpr ⟨b,hs mb,r⟩⟩
    intro m
    obtain ⟨ma,mv⟩ := mem_inter.mp m
    obtain ⟨b,mb,r⟩ := mem_biUnion.mp mv
    have sb := (mem_filter.mp mb).2
    refine mem_biUnion.mpr ⟨b,mem_filter.mpr ⟨mb,?_⟩,r⟩
    intro a' ma'
    rwa [card_le_one.mp sb.le a' ma' a r]
  have eh := h.ones cap hs
  rw [eq] at eh
  have ub : U.card ≤ t*d := (card_biUnion_le_card_mul A f d (fun b m =>
    small b (ha m))).trans (Nat.mul_le_mul_right _ size)
  have hh : H.card ≤ t*d := eh.symm.trans_le ((card_le_card inter_subset_left).trans ub)
  have step := h (A ∪ H) (union_subset ha (hs.trans (filter_subset _ _))) (by
    refine (card_union_le _ _).trans ?_
    rw [add_mul,one_mul,mul_comm d t]
    omega)
  have dis : Disjoint A H := disjoint_left.mpr fun _ m r => (mem_sdiff.mp (sub m)).2 (hs r)
  rw [card_union_of_disjoint dis,union_biUnion,eq,show A.biUnion f = U from rfl,
    union_eq_left.mpr inter_subset_left] at step
  have rest : A.biUnion (fun b => f b \ taken R f) = U \ taken R f := by
    ext a
    simp [U,← exists_and_right,and_assoc]
  rw [rest]
  have k := card_sdiff_add_card_inter U (taken R f)
  omega

end
end EpsNets3D.Transversals.Stars
