module

public import EpsNetsAnalysis.BlockCount
public import EpsNetsAnalysis.WordShift

@[expose] public section

namespace EpsNets3D.OrderedPieces
noncomputable section
open scoped Classical
open Finset BinaryGrid DenseGrid

/-- A local incidence relation and a row order, chosen independently in each chart. -/
structure Piece (α β : Type) where
  rows : Finset α
  cols : Finset β
  rel : β → α → Prop
  ord : LinearOrder α

def Piece.sparse {α β : Type} (g : Piece α β) (s : ℕ) :=
  letI : LinearOrder α := g.ord
  BlockCount.Free g.rel g.rows g.cols s

theorem ordered_cover {α β ι : Type} [Nonempty α] [Fintype ι]
    (P : Finset α) (S : Finset β) (R : β → α → Prop) (g : ι → Piece α β)
    {p s : ℕ} (hp : P.card ≤ 2^p)
    (sub : ∀ i, (g i).rows ⊆ P)
    (mem : ∀ q ∈ S, ∀ x ∈ P, R q x →
      ∃ i, q ∈ (g i).cols ∧ x ∈ (g i).rows ∧ (g i).rel q x)
    (free : ∀ i, (g i).sparse s) :
    BlockCount.wt R P S ≤
      2^s * (∑ i, (g i).cols.card) + (p+1)^s * (∑ i, (g i).rows.card) := by
  let val (i : ι) (q : β) :=
    if q ∈ (g i).cols then ((g i).rows.filter ((g i).rel q)).card else 0
  have hq (q : β) (hq : q ∈ S) : (P.filter (R q)).card ≤ ∑ i, val i q := by
    let f (i : ι) :=
      if q ∈ (g i).cols then (g i).rows.filter ((g i).rel q) else ∅
    have h : P.filter (R q) ⊆ univ.biUnion f := by
      intro x hx
      obtain ⟨a,c⟩ := mem_filter.mp hx
      obtain ⟨i,e,b,d⟩ := mem q hq x a c
      exact mem_biUnion.mpr ⟨i,mem_univ _,by simp [f,e,b,d]⟩
    refine (card_le_card h).trans (card_biUnion_le.trans ?_)
    exact sum_le_sum fun i _ => by simp [f,val,apply_ite card]
  have hi (i : ι) : ∑ q ∈ S, val i q ≤
      2^s * (g i).cols.card + (p+1)^s * (g i).rows.card := by
    let : LinearOrder α := (g i).ord
    have h := BlockCount.bound ((card_le_card (sub i)).trans hp)
        (show BlockCount.Free (g i).rel (g i).rows (g i).cols s from free i)
    apply le_trans _ h
    simp only [val, ← sum_filter, BlockCount.wt]
    exact sum_le_sum_of_subset (fun _ hx => (mem_filter.mp hx).2)
  unfold BlockCount.wt
  refine (sum_le_sum hq).trans ?_
  rw [sum_comm, mul_sum, mul_sum, ← sum_add_distrib]
  exact sum_le_sum fun i _ => hi i

/-- The grid's word-shift submatrix forces high total row replication.
The cover only needs to include incidences, so overlaps between charts are allowed. -/
theorem shift_budget {b h k p s c L : ℕ} [NeZero b] {ι : Type} [Fintype ι]
    (g : ι → Piece (Site b h) (Path b h))
    (digits : b ≤ 2^k) (size : (h+1)*b^h ≤ 2^p)
    (cover : ∀ q x, hit ((k+1)*h) (leaf k q) (node k x) →
      ∃ i, q ∈ (g i).cols ∧ x ∈ (g i).rows ∧ (g i).rel q x)
    (free : ∀ i, (g i).sparse s)
    (columns : ∑ i, (g i).cols.card ≤ c*(b^h*b))
    (rows : ∑ i, (g i).rows.card ≤ L*((h+1)*b^h))
    (levels : 2*2^s*c ≤ h+1) :
    b ≤ 2*(p+1)^s*L := by
  let : Nonempty (Site b h) := ⟨0, fun _ => 0⟩
  have card : (univ : Finset (Site b h)).card ≤ 2^p := by
    simpa [Site,Word] using size
  have bound := ordered_cover univ univ visit g card
    (fun i => subset_univ _) (fun q _ x _ hx => cover q x ((visit_iff digits q x).mp hx)) free
  have hpath : (univ : Finset (Path b h)).card = b^h*b := by simp [Path,Word]
  simp only [BlockCount.wt, visits, sum_const, smul_eq_mul, hpath] at bound
  have pay := bound.trans (Nat.add_le_add
    (Nat.mul_le_mul_left _ columns) (Nat.mul_le_mul_left _ rows))
  have half := Nat.mul_le_mul_left (b^h*b) levels
  have bpos : 0 < b := NeZero.pos _
  apply Nat.le_of_mul_le_mul_left _ (show 0 < (h+1)*b^h by positivity)
  nlinarith only [pay,half]

end
end EpsNets3D.OrderedPieces
