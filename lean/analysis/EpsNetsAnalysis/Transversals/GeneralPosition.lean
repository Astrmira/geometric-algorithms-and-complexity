module

public import EpsNetsAnalysis.Transversals.Depth

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

/-- 一个坐标方向上的闭投影。 -/
structure Span (I : Type) where
  lo : I → ℝ
  hi : I → ℝ
  valid : ∀ i, lo i ≤ hi i

namespace Span

variable {I : Type}

def Near (X : Span I) (i j : I) := X.lo i ≤ X.hi j ∧ X.lo j ≤ X.hi i

def Inside (X : Span I) (i j : I) := X.lo j ≤ X.lo i ∧ X.hi i ≤ X.hi j

def Generic (X : Span I) := Function.Injective X.lo ∧ Function.Injective X.hi ∧
  ∀ i j, X.lo i ≠ X.hi j

def Common (X Y : Span I) (C : Finset I) :=
  ∀ i ∈ C, ∀ j ∈ C, X.Near i j ∧ Y.Near i j

def Free (X Y : Span I) (D : Finset I) :=
  ∀ i ∈ D, ∀ j ∈ D, i ≠ j → ¬ (X.Near i j ∧ Y.Near i j)

/-- 区间族两两相交就有公共点，退化端点也允许。 -/
theorem common_coord (X : Span I) {C : Finset I} (h : ∀ i ∈ C, ∀ j ∈ C, X.Near i j) :
    ∃ t, ∀ i ∈ C, X.lo i ≤ t ∧ t ≤ X.hi i := by
  by_cases e : C.Nonempty
  · obtain ⟨i,hi,m⟩ := exists_max_image C X.lo e
    exact ⟨X.lo i,fun j hj => ⟨m j hj,(h i hi j hj).1⟩⟩
  · exact ⟨0,fun _ hi => (e ⟨_,hi⟩).elim⟩

variable [Fintype I]

abbrev Key := Lex (ℝ × Lex (ℕ × ℕ))

def num (i : I) := (Fintype.equivFin I i).val

private theorem num_inj : Function.Injective (num (I := I)) :=
  fun _ _ e => (Fintype.equivFin I).injective (Fin.ext e)

/-- 原端点相等时，先排左端点，再排右端点。同类端点按副本号升序排。 -/
def key (X : Span I) (z : I × Bool) : Key :=
  toLex (if z.2 then X.hi z.1 else X.lo z.1, toLex (if z.2 then 1 else 0, num z.1))

def rank (X : Span I) (z : I × Bool) : ℝ :=
  ((univ.filter fun u => X.key u ≤ X.key z).card : ℝ)

private theorem rank_le (X : Span I) (i j : I × Bool) :
    X.rank i ≤ X.rank j ↔ X.key i ≤ X.key j := by
  unfold rank
  rw [Nat.cast_le]
  constructor
  · intro h
    by_contra! rev
    have sub : (univ.filter fun u => X.key u ≤ X.key j) ⊂
        (univ.filter fun u => X.key u ≤ X.key i) := by
      refine ⟨fun _ hu => mem_filter.mpr ⟨mem_univ _,(mem_filter.mp hu).2.trans rev.le⟩,?_⟩
      exact fun back => rev.not_ge (mem_filter.mp (back (mem_filter.mpr ⟨mem_univ i,le_rfl⟩))).2
    exact (card_lt_card sub).not_ge h
  · exact fun h => card_le_card fun _ hu =>
      mem_filter.mpr ⟨mem_univ _,(mem_filter.mp hu).2.trans h⟩

theorem cross (X : Span I) (i j : I) :
    X.rank (i,false) ≤ X.rank (j,true) ↔ X.lo i ≤ X.hi j := by
  rw [rank_le]
  conv_rhs => rw [le_iff_lt_or_eq]
  simp [key,Prod.Lex.le_iff]

private theorem end_inj (X : Span I) {i j : I} {a b : Bool}
    (e : X.rank (i,a) = X.rank (j,b)) : i = j ∧ a = b := by
  have eq := le_antisymm ((rank_le X _ _).mp e.le) ((rank_le X _ _).mp e.ge)
  have h : ((if a then 1 else 0 : ℕ),num i) = ((if b then 1 else 0 : ℕ),num j) :=
    toLex.injective (congrArg Prod.snd (toLex.injective eq))
  have n : num i = num j := congrArg Prod.snd h
  refine ⟨num_inj n,?_⟩
  have t := congrArg Prod.fst h
  cases a <;> cases b <;> simp at t ⊢

def split (X : Span I) : Span I where
  lo i := X.rank (i,false)
  hi i := X.rank (i,true)
  valid i := (X.cross i i).mpr (X.valid i)

theorem split_generic (X : Span I) : X.split.Generic :=
  ⟨fun _ _ e => (end_inj X e).1,fun _ _ e => (end_inj X e).1,
    fun _ _ e => Bool.false_ne_true (end_inj X e).2⟩

theorem split_near (X : Span I) (i j : I) :
    X.split.Near i j ↔ X.Near i j := and_congr (X.cross i j) (X.cross j i)

theorem old_inside (X : Span I) {i j : I} (h : X.split.Inside i j) : X.Inside i j :=
  ⟨Prod.Lex.monotone_fst _ _ ((rank_le X (j,false) (i,false)).mp h.1),
   Prod.Lex.monotone_fst _ _ ((rank_le X (i,true) (j,true)).mp h.2)⟩

theorem equal_ends (X : Span I) {i j : I} (h : X.split.Inside i j) (e : X.Inside j i) :
    i = j := by
  have old := X.old_inside h
  have lo := le_antisymm e.1 old.1
  have hi := le_antisymm e.2 old.2
  have a := (rank_le X (j,false) (i,false)).mp h.1
  have b := (rank_le X (i,true) (j,true)).mp h.2
  simp [key,Prod.Lex.le_iff,lo,hi] at a b
  exact num_inj (le_antisymm b a)

end Span

/-- 总稿 W1 的等价有限形式。C 给出共同深度，D 给出不交族。 -/
def DepthPacking {I : Type} [Fintype I] (X Y : Span I) : Prop :=
  ∃ C D, X.Common Y C ∧ X.Free Y D ∧ Fintype.card I ≤ 8965*C.card*D.card

def W1 : Prop :=
  ∀ (I : Type) [Fintype I] (X Y : Span I), X.Generic → Y.Generic →
    (∀ i j, X.Inside i j → Y.Inside i j → i = j) →
    (∃ C, X.Common Y C ∧ 4 ≤ C.card) → DepthPacking X Y

theorem general_position (h : W1) {I : Type} [Fintype I] (X Y : Span I)
    (minimal : ∀ i j, X.Inside i j → Y.Inside i j → X.Inside j i)
    (thick : ∃ C, X.Common Y C ∧ 4 ≤ C.card) : DepthPacking X Y := by
  have ne (i j) (x : X.split.Inside i j) (y : Y.split.Inside i j) : i = j :=
    X.equal_ends x (minimal i j (X.old_inside x) (Y.old_inside y))
  have move (i j) : X.split.Near i j ∧ Y.split.Near i j ↔ X.Near i j ∧ Y.Near i j :=
    and_congr (X.split_near i j) (Y.split_near i j)
  obtain ⟨F,hF,hc⟩ := thick
  obtain ⟨C,D,c,d,le⟩ := h I X.split Y.split X.split_generic Y.split_generic ne
    ⟨F,fun i hi j hj => (move i j).mpr (hF i hi j hj),hc⟩
  exact ⟨C,D,fun i hi j hj => (move i j).mp (c i hi j hj),
    fun i hi j hj neq e => d i hi j hj neq ((move i j).mpr e),le⟩

end
end EpsNets3D.Transversals
