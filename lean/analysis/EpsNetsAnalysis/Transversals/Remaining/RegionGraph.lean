module

public import EpsNetsAnalysis.Transversals.Remaining.Partition
public import EpsNetsAnalysis.Transversals.Remaining.Exclude
public import EpsNetsAnalysis.Transversals.Remaining.Colour
public import Mathlib.Tactic.Choose

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
open CliqueMask

abbrev Entry := ℕ × ℕ × Cell

def cross (rows cols : List Entry) :=
  rows.all fun a => cols.all fun b =>
    (a.2.1.testBit b.1 && b.2.1.testBit a.1) || excludes a.2.2 b.2.2

def allowed (a b : Entry) : Prop :=
  ∀ {u v : V} {r t : ℝ}, Represents a.2.2 u r → Represents b.2.2 v t →
    Together u v r t → a.2.1.testBit b.1 = true ∧ b.2.1.testBit a.1 = true

def Sound (rows : List Entry) := ∀ a ∈ rows, ∀ b ∈ rows, allowed a b

theorem across {rows cols : List Entry} (h : cross rows cols = true)
    {a b : Entry} (x : a ∈ rows) (y : b ∈ cols) : allowed a b := by
  intro u v r t i j p
  have ok := List.all_eq_true.mp (List.all_eq_true.mp h a x) b y
  exact Bool.and_eq_true_iff.mp ((Bool.or_eq_true_iff.mp ok).resolve_right (compatible i j p))

theorem combine {rows cols : List Entry} (h : cross rows (rows++cols) = true) (c : Sound cols) :
    Sound (rows++cols) := by
  intro a x b y
  rcases List.mem_append.mp x with x|x
  · exact across h x y
  rcases List.mem_append.mp y with y|y
  · intro u v r t ha hb p
    exact (across h y (List.mem_append.mpr (.inr x)) hb ha (symmetric p)).symm
  · exact c _ x _ y

theorem empty : Sound [] := fun _ h => nomatch h

def fitsGraph (G : List ℕ) (a : Entry) :=
  decide (a.1 < G.length) && (adj G a.1 == a.2.1)

theorem certify {m : Bool} {t : Scheme} {rows : List Entry} {G : List ℕ}
    (ok : Sound rows)
    (eq : rows.map (fun a => a.2.2) = regions m t)
    (test : rows.all (fitsGraph G) = true)
    (capacity : ∀ {P : Finset V} {f : V → ℕ}, Realizes G f P →
      Eligible f P (2^G.length-1) → P.card ≤ if m then 5 else 6) :
    Limit m := by
  intro P u r membership paired
  have assign (p : V) (hp : p ∈ P) : ∃ a ∈ rows, Represents a.2.2 (u p) (r p) := by
    obtain ⟨C,hC,v⟩ := cover t (membership p hp).1 (membership p hp).2
    rw [← eq] at hC
    obtain ⟨a,ma,rfl⟩ := List.mem_map.mp hC
    exact ⟨a,ma,v⟩
  let _ : Nonempty Cell := ⟨⟨[],0,0⟩⟩
  choose! a ma hit using assign
  have row (p) (hp : p ∈ P) : (a p).1 < G.length ∧ adj G (a p).1 = (a p).2.1 := by
    have h := List.all_eq_true.mp test _ (ma p hp)
    simpa only [fitsGraph,Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq] using h
  apply capacity (f := fun p => (a p).1)
  · intro p hp q hq ne
    rw [(row p hp).2]
    exact (ok _ (ma p hp) _ (ma q hq) (hit p hp) (hit q hq) (paired p hp q hq ne)).1
  · intro p hp
    rw [Nat.testBit_two_pow_sub_one]
    exact decide_eq_true (row p hp).1

end EpsNets3D.Transversals.GreedyCap
