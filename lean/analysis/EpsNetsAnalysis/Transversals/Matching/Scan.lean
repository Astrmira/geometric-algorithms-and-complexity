module

public import EpsNetsAnalysis.Transversals.NetGraph.Words
public import EpsNetsAnalysis.Transversals.Matching.Augment

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

variable [Fintype I]

def menu (I : Type) [Fintype I] :=
  (univ : Finset I) ×ˢ (univ : Finset I) ×ˢ words I 5

theorem menu_le (I : Type) [Fintype I] :
    (menu I).card ≤ Fintype.card I ^ 2 * (Fintype.card I+1)^5 := by
  rw [menu,card_product,card_product,card_univ,pow_two,← mul_assoc]
  exact Nat.mul_le_mul_left _ (words_le I 5)

def moves (M : Matching A) :=
  (menu I).filter fun p => M.Route p.1 p.2.1 p.2.2

theorem done (M : Matching A) : ¬M.moves.Nonempty ↔ M.Local := by
  constructor
  · intro h s t l hl p
    exact h ⟨(s,t,l),mem_filter.mpr ⟨mem_product.mpr ⟨mem_univ _,
      mem_product.mpr ⟨mem_univ _,mem_words.mpr hl⟩⟩,p⟩⟩
  rintro h ⟨⟨s,t,l⟩,m⟩
  obtain ⟨g,z⟩ := mem_filter.mp m
  exact h s t l (mem_words.mp (mem_product.mp (mem_product.mp g).2).2) z

def first (M : Matching A) (h : M.moves.Nonempty) : ↥M.moves :=
  let n : M.moves.toList ≠ [] := by simpa using h.ne_empty
  ⟨M.moves.toList.head n,mem_toList.mp (List.head_mem n)⟩

def step (M : Matching A) : Matching A :=
  if h : M.moves.Nonempty then
    let p := M.first h
    M.applyPath p.val.1 p.val.2.1 p.val.2.2 (mem_filter.mp p.property).2
  else M

theorem finished (h : M.Local) : M.step = M := by
  rw [step,dite_eq_right ((done _).mpr h)]

theorem larger (h : ¬M.Local) : M.paired.card < M.step.paired.card := by
  have z : M.moves.Nonempty := Classical.byContradiction fun g => h ((done _).mp g)
  rw [step,dite_eq_left z]
  exact more _

def run (A : Graph I) : ℕ → Matching A
  | 0 => start A
  | n+1 => (run A n).step

theorem progress (A : Graph I) (n : ℕ) :
    (run A n).Local ∨ n ≤ (run A n).paired.card := by
  induction n with
  | zero => exact Or.inr (Nat.zero_le _)
  | succ n ih =>
    rw [run]
    by_cases h : (run A n).Local
    · rw [finished h];exact .inl h
    exact .inr (Nat.succ_le_of_lt (lt_of_le_of_lt (ih.resolve_left h) (larger h)))

/-- 每次扫描至多 n²(n+1)⁵ 个候选，扫描次数至多 n。 -/
def output (A : Graph I) : Matching A := run A (Fintype.card I)

theorem local_output (A : Graph I) : (output A).Local := by
  rcases progress A (Fintype.card I) with h|h
  · exact h
  by_contra n
  have t := larger n
  exact (not_lt.mpr (card_le_univ _)) (lt_of_le_of_lt h t)
end Matching

end
end EpsNets3D.Transversals.NetGraph
