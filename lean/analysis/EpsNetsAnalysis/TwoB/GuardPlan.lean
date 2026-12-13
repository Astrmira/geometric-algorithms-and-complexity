module

public import EpsNetsAnalysis.TwoB.Core

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {P X V : Type} [Fintype X] {I S : Finset V} {C B : V → P → Prop} {U : V → X → Prop}
  {k r A L : ℕ} {G : V → Finset P}

/-- 副本编号 x 记载原点 p x，可以有相同的像。 -/
def liftRows (p : X → P) (B : V → P → Prop) (i : V) (x : X) := B i (p x)

def col (U : V → X → Prop) (i : V) := univ.filter (U i)

def rows (U : V → X → Prop) (S : Finset V) (x : X) :=
  S.filter (fun i => U i x)

def deg (U : V → X → Prop) (S : Finset V) (x : X) := (rows U S x).card

def moment (U : V → X → Prop) (S : Finset V) := ∑ x, (deg U S x)^2

def Meets (C : V → P → Prop) (i : V) (T : Finset P) := ∃ p ∈ T, C i p

def Covers (C : V → P → Prop) (S : Finset V) (T : Finset P) :=
  ∀ i ∈ S, Meets C i T

/-- 每一对中，至少一方的修补点没有命中另一方。 -/
def Apart (C : V → P → Prop) (G : V → Finset P) (S : Finset V) :=
  ∀ i ∈ S, ∀ j ∈ S, i ≠ j → ¬ Meets C j (G i) ∨ ¬ Meets C i (G j)

structure Band (U : V → X → Prop) (I : Finset V) (k : ℕ) : Prop where
  pos : 0 < k
  ne : 0 < Fintype.card X
  fits : k ≤ Fintype.card X
  mult : 128 ∣ k
  lo : ∀ i ∈ I, k ≤ (col U i).card
  hi : ∀ i ∈ I, (col U i).card < 2*k

structure Large (U : V → X → Prop) (S : Finset V) (k A : ℕ) : Prop where
  lo : A*Fintype.card X ≤ S.card*k
  hi : S.card*k ≤ 2*A*Fintype.card X
  bound : moment U S ≤ 160*A^2*Fintype.card X

structure Plan (C : V → P → Prop) (U : V → X → Prop) (I : Finset V)
    (G : V → Finset P) (k A L : ℕ) : Prop where
  self : ∀ i ∈ I, Meets C i (G i)
  size : ∀ i ∈ I, (G i).card ≤ L
  stop : ∀ S ⊆ I, Apart C G S → Large U S k A → False

def Strategy (C B : V → P → Prop) (I : Finset V) (r A L : ℕ) : Prop :=
  ∀ (X : Type) [Fintype X] (p : X → P) (J : Finset V), J ⊆ I →
    ∀ k, Fintype.card X ≤ r*k → Band (liftRows p B) J k →
      ∃ G, Plan C (liftRows p B) J G k A L

@[simp] theorem in_col {i : V} {x : X} : x ∈ col U i ↔ U i x := by simp [col]

omit [Fintype X] in
@[simp] theorem in_rows {i : V} {x : X} : i ∈ rows U S x ↔ i ∈ S ∧ U i x := by
  simp [rows]

theorem card_filter_sum {α : Type} (T : Finset α) (p : α → Prop) [DecidablePred p] :
    (T.filter p).card = ∑ x ∈ T, if p x then 1 else 0 := by simp

theorem sum_deg (U : V → X → Prop) (S : Finset V) :
    ∑ x, deg U S x = ∑ i ∈ S, (col U i).card := by
  simp only [deg,rows,col,card_filter_sum]
  rw [sum_comm]

theorem Band.degree (h : Band U I k) (s : S ⊆ I) :
    ∑ x, deg U S x ≤ S.card*(2*k) := by
  rw [sum_deg]
  exact (sum_le_sum (s := S) (fun i a => (h.hi _ (s a)).le)).trans_eq
    (by rw [sum_const,smul_eq_mul])

theorem moment_add (U : V → X → Prop) (S : Finset V) (i : V) (e : i ∉ S) :
    moment U (insert i S) =
    moment U S + 2*(∑ x ∈ col U i, deg U S x) + (col U i).card := by
  have g (x : X) : (deg U (insert i S) x)^2 =
      (deg U S x)^2 + 2*(if U i x then deg U S x else 0) + (if U i x then 1 else 0) := by
    unfold deg rows
    rw [filter_insert]
    split <;> simp [*,card_insert_of_notMem]
    ring
  unfold moment
  simp only [g,sum_add_distrib,← mul_sum,sum_boole]
  rw [← sum_filter]
  rfl

/-- 只要当前列在已有行度上的总量小，加入它就保持二阶矩预算。 -/
theorem Plan.greedy (h : Plan C U I G k A L) (b : Band U I k) (a : 1 ≤ A) :
    ∃ (T : Finset P) (d : X → ℕ), T.card*k ≤ 2*A*L*Fintype.card X ∧
      ∑ x, d x ≤ 4*A*Fintype.card X ∧
      ∀ i ∈ I, ¬ Meets C i T → 32*A*k ≤ ∑ x ∈ col U i, d x := by
  let n := Fintype.card X
  let OK := fun S => Apart C G S ∧ (S : Finset V).card*k ≤ 2*A*n ∧
    moment U S ≤ 66*A*S.card*k
  have e : ∅ ∈ I.powerset.filter OK := by
    rw [mem_filter]
    simp [OK,Apart,moment,deg,rows]
  obtain ⟨S,u,top⟩ := exists_max_image _ card ⟨_,e⟩
  obtain ⟨s,sep,hi,d⟩ := mem_filter.mp u
  have sub := mem_powerset.mp s
  have lt : S.card*k < A*n := by
    by_contra! l
    apply h.stop S sub sep
    refine ⟨l,hi,?_⟩
    change moment U S ≤ 160*A^2*n
    linarith only [d,Nat.mul_le_mul_left (66*A) hi,Nat.zero_le (A^2*n)]
  refine ⟨S.biUnion G,deg U S,?_,?_,?_⟩
  · have c : (S.biUnion G).card ≤ S.card*L :=
      card_biUnion_le.trans ((sum_le_sum fun i x => h.size _ (sub x)).trans_eq
        (by rw [sum_const,smul_eq_mul]))
    change _ ≤ 2*A*L*n
    linarith only [Nat.mul_le_mul_right k c,Nat.mul_le_mul_right L hi]
  · change _ ≤ 4*A*n
    linarith only [b.degree sub,hi]
  · intro i x miss
    have z (j) (y : j ∈ S) : ¬ Meets C i (G j) := by
      rintro ⟨q,w,g⟩
      exact miss ⟨q,mem_biUnion.mpr ⟨j,y,w⟩,g⟩
    have ni : i ∉ S := fun y => z i y (h.self i x)
    have ss : Apart C G (insert i S) := by
      intro j jh t th ne
      rcases mem_insert.mp jh with rfl|v <;> rcases mem_insert.mp th with rfl|w
      · contradiction
      · exact Or.inr (z _ w)
      · exact Or.inl (z _ v)
      · exact sep _ v _ w ne
    by_contra! bad
    have p := top (insert i S) (by
      refine mem_filter.mpr ⟨mem_powerset.mpr (insert_subset x sub),ss,?_,?_⟩
      · rw [card_insert_of_notMem ni]
        have j : k ≤ n := b.fits
        have an : n ≤ A*n := Nat.le_mul_of_pos_left _ a
        linarith
      · rw [card_insert_of_notMem ni,moment_add _ _ _ ni]
        linarith only [d,b.hi _ x,bad,Nat.mul_le_mul_right k a])
    rw [card_insert_of_notMem ni] at p
    omega


end
end EpsNets3D.TwoB.Upper
