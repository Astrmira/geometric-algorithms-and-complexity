module

public import EpsNetsAnalysis.BlockCount

@[expose] public section

namespace EpsNets3D.ExclusivePacking
noncomputable section
open scoped Classical
open Finset BlockCount

variable {α β : Type} [LinearOrder α] {R : β → α → Prop}
    {w : α → ℕ} {P T S₀ : Finset α} {S : Finset β} {s p l : ℕ}

def rows (R : β → α → Prop) (T : Finset α) (a b : β) :=
  T.filter fun x => ¬(R a x ∧ R b x)

def mass (w : α → ℕ) (R : β → α → Prop) (P : Finset α) (a : β) :=
  ∑ x ∈ P.filter (R a), w x

/-- Alternation on the symmetric difference only. -/
def FreeDiff (R : β → α → Prop) (T : Finset α) (S : Finset β) (s : ℕ) :=
  ∀ a ∈ S, ∀ b ∈ S, a ≠ b → ¬Alt R (rows R T a b) a b s

def Small (w : α → ℕ) (R : β → α → Prop) (T : Finset α) (S : Finset β) (l : ℕ) :=
  ∀ a ∈ S, ∀ b ∈ S, a ≠ b →
     (∑ x ∈ T.filter (fun x => R a x ∧ R b x), w x) < l

def Outer (T P : Finset α) :=
  ∀ x ∈ T, x ∈ P ∨ (∀ y ∈ P, x < y) ∨ (∀ y ∈ P, y < x)

def cost (s p : ℕ) := 4 * 2^s * (p+1)^s

omit [LinearOrder α] in
theorem Small.sub (h : Small w R T S l) (p₁ : P ⊆ T) {U : Finset β} (p₂ : U ⊆ S) :
    Small w R P U l := by
  intro a ha b hb ne
  exact lt_of_le_of_lt (sum_le_sum_of_subset (filter_subset_filter _ p₁))
    (h a (p₂ ha) b (p₂ hb) ne)

omit [LinearOrder α] in
theorem Small.exists_exclusive (h : Small w R T S l)
    (sub : S₀ ⊆ T) {a b : β} (ha : a ∈ S) (hb : b ∈ S) (ne : a ≠ b)
    (big : l ≤ mass w R S₀ a) : ∃ x ∈ S₀, R a x ∧ ¬R b x := by
  by_contra! bad
  have inc : S₀.filter (R a) ⊆ T.filter (fun x => R a x ∧ R b x) := by
    intro x hx
    obtain ⟨e,d⟩ := mem_filter.mp hx
    exact mem_filter.mpr ⟨sub e,d,bad x e d⟩
  exact (h a ha b hb ne).not_ge (big.trans (sum_le_sum_of_subset inc))

theorem FreeDiff.sub (h : FreeDiff R T S s) (p₁ : P ⊆ T)
    {U : Finset β} (p₂ : U ⊆ S) : FreeDiff R P U s := by
  rintro a ha b hb ne ⟨f,hf,mono⟩
  exact h a (p₂ ha) b (p₂ hb) ne ⟨f,fun i hi =>
    ⟨filter_subset_filter _ p₁ (hf i hi).1,(hf i hi).2⟩,mono⟩

/-- If every column has enough weight on one common side of a window,
a forbidden alternation in the window can be extended by an exclusive row. -/
theorem drop (free : FreeDiff R T S (s+1)) (small : Small w R T S l)
    (sub : P ⊆ T) (sub' : S₀ ⊆ T) {U : Finset β} (uc : U ⊆ S)
    (side : (∀ x ∈ S₀, ∀ y ∈ P, x < y) ∨ (∀ x ∈ P, ∀ y ∈ S₀, x < y))
    (big : ∀ a ∈ U, l ≤ mass w R S₀ a) : FreeDiff R P U s := by
  intro a ha b hb ne alt
  obtain ⟨x,hx,xa,xb⟩ := small.exists_exclusive sub' (uc ha) (uc hb) ne (big a ha)
  obtain ⟨y,hy,yb,ya⟩ := small.exists_exclusive sub' (uc hb) (uc ha) ne.symm (big b hb)
  let A := rows R S₀ a b
  let B := rows R P a b
  have ma : a ∈ live R A U :=
    mem_filter.mpr ⟨ha,x,mem_filter.mpr ⟨hx,fun h => xb h.2⟩,xa⟩
  have mb : b ∈ live R A U :=
    mem_filter.mpr ⟨hb,y,mem_filter.mpr ⟨hy,fun h => ya h.1⟩,yb⟩
  have outer : A ⊆ rows R T a b := filter_subset_filter _ sub'
  have inner : B ⊆ rows R T a b := filter_subset_filter _ sub
  rcases side with side|side
  · have sep : ∀ x ∈ A, ∀ y ∈ B, x < y :=
      fun _ e _ d => side _ (mem_filter.mp e).1 _ (mem_filter.mp d).1
    have sw : rows R T a b = rows R T b a := by simp [rows,and_comm]
    obtain ⟨f,hf,mono⟩ := alt.first sep mb
    apply free b (uc hb) a (uc ha) ne.symm
    rw [← sw]
    exact ⟨f,fun i hi => ⟨union_subset outer inner (hf i hi).1,(hf i hi).2⟩,mono⟩
  · have sep : ∀ x ∈ B, ∀ y ∈ A, x < y :=
      fun _ e _ d => side _ (mem_filter.mp e).1 _ (mem_filter.mp d).1
    obtain ⟨f,hf,mono⟩ := alt.last sep ma mb
    apply free a (uc ha) b (uc hb) ne
    exact ⟨f,fun i hi => ⟨union_subset inner outer (hf i hi).1,(hf i hi).2⟩,mono⟩

private theorem mass_union_le (w : α → ℕ) (R : β → α → Prop) (L U : Finset α) (a : β) :
    mass w R (L ∪ U) a ≤ mass w R L a + mass w R U a := by
  simp only [mass,filter_union]
  rw [← sum_union_inter]
  exact Nat.le_add_right _ _

private theorem cost_step (s p : ℕ) :
    cost s (p+1) + cost s (p+1) + cost (s+1) p ≤ cost (s+1) (p+1) := by
  have t := Nat.mul_le_mul_left (4*2^(s+1)*(p+1))
    (Nat.pow_le_pow_left (Nat.le_succ (p+1)) s)
  unfold cost
  rw [pow_succ 2 s] at t
  rw [pow_succ 2 s,pow_succ (p+1) s,pow_succ (p+1+1) s]
  linarith only [t]

omit [LinearOrder α] in
private theorem one_column (w : α → ℕ) (R : β → α → Prop)
    (one : S.card ≤ 1) (l p s : ℕ)
    (large : ∀ a ∈ S, 4^s*l ≤ 4*mass w R P a) :
    l*S.card ≤ cost s p * ∑ x ∈ P, w x := by
  rcases S.eq_empty_or_nonempty with e|⟨a,ha⟩
  · simp [e]
  have total : mass w R P a ≤ ∑ x ∈ P, w x := sum_le_sum_of_subset (filter_subset _ _)
  have c : 4 ≤ cost s p := by
    unfold cost
    exact (Nat.le_mul_of_pos_right _ (show 0 < 2^s by positivity)).trans
      (Nat.le_mul_of_pos_right _ (by positivity))
  calc
    l*S.card ≤ l := by simpa using Nat.mul_le_mul_left l one
    _ ≤ 4^s*l := Nat.le_mul_of_pos_left _ (by positivity)
    _ ≤ _ := (large a ha).trans (Nat.mul_le_mul c total)

/-- The weight retained inside a window need only be one quarter of the
initial minimum. The outside mass is always measured in the original window
until an exclusive endpoint has been reserved. -/
private theorem window_bound [Nonempty α] (s p : ℕ)
    (hp : P.card ≤ 2^p) (sub : P ⊆ T) (out : Outer T P)
    (free : FreeDiff R T S s) (small : Small w R T S l)
    (massive : ∀ a ∈ S, 4^s*l ≤ mass w R T a)
    (large : ∀ a ∈ S, 4^s*l ≤ 4*mass w R P a) :
    l*S.card ≤ cost s p * ∑ x ∈ P, w x := by
  induction s generalizing T P S p with
  | zero =>
    have one : S.card ≤ 1 := card_le_one.mpr fun a ha b hb => by
      by_contra ne
      exact free a ha b hb ne ⟨fun _ => Classical.arbitrary α,by simp,by simp⟩
    exact one_column w R one l p 0 large
  | succ s lower =>
    have inside (a : β) (ha : a ∈ S) : 4^s*l ≤ mass w R P a := by
      have b := large a ha
      rw [pow_succ] at b
      nlinarith only [b]
    induction p generalizing P S with
    | zero =>
      have one : S.card ≤ 1 := card_le_one.mpr fun a ha b hb => by
        by_contra ne
        have low (c : β) (hc : c ∈ S) : l ≤ mass w R P c :=
          (Nat.le_mul_of_pos_left _ (by positivity)).trans (inside c hc)
        obtain ⟨x,hx,xa,xb⟩ := small.exists_exclusive sub ha hb ne (low a ha)
        obtain ⟨y,hy,yb,ya⟩ := small.exists_exclusive sub hb ha (Ne.symm ne) (low b hb)
        have e := card_le_one.mp (by simpa using hp : P.card ≤ 1) x hx y hy
        exact xb (e.symm ▸ yb)
      exact one_column w R one l 0 (s+1) large
    | succ p descend =>
      let A := T.filter fun x => ∀ y ∈ P, x < y
      let B := T.filter fun x => ∀ y ∈ P, y < x
      have at' : A ⊆ T := filter_subset _ _
      have bt : B ⊆ T := filter_subset _ _
      let SA := S.filter fun a => l ≤ mass w R A a
      let SB := S.filter fun a => l ≤ mass w R B a
      have sa : SA ⊆ S := filter_subset _ _
      have sb : SB ⊆ S := filter_subset _ _
      have key (G : Finset β) (gs : G ⊆ S) (drop' : FreeDiff R P G s) :
          l*G.card ≤ cost s (p+1) * ∑ x ∈ P, w x :=
        lower _ hp (Subset.refl P) (fun _ hx => Or.inl hx) drop' (small.sub sub gs)
          (fun a ha => inside a (gs ha)) (fun a ha => (inside a (gs ha)).trans
            (Nat.le_mul_of_pos_left _ (by decide)))
      have ia := key SA sa (drop free small sub at' sa
        (.inl (fun _ hx => (mem_filter.mp hx).2)) (fun _ ha => (mem_filter.mp ha).2))
      have ib := key SB sb (drop free small sub bt sb
        (.inr (fun y hy _ hx => (mem_filter.mp hx).2 y hy)) (fun _ hb => (mem_filter.mp hb).2))
      obtain ⟨L,U,eq,_,lh,uh,sep⟩ := halves P hp
      have ls : L ⊆ P := eq.symm ▸ subset_union_left
      have us : U ⊆ P := eq.symm ▸ subset_union_right
      have ol : Outer T L := by
        intro x hx
        rcases out x hx with e|e|e
        · rw [eq] at e
          exact (mem_union.mp e).elim Or.inl (fun v => .inr (.inr (fun y hy => sep y hy x v)))
        · exact .inr (.inl (fun y hy => e y (ls hy)))
        · exact .inr (.inr (fun y hy => e y (ls hy)))
      have ou : Outer T U := by
        intro x hx
        rcases out x hx with e|e|e
        · rw [eq] at e
          exact (mem_union.mp e).elim (fun v => .inr (.inl (sep x v))) Or.inl
        · exact .inr (.inl (fun y hy => e y (us hy)))
        · exact .inr (.inr (fun y hy => e y (us hy)))
      let keep (Q : Finset α) := S.filter fun a => 4^s*l ≤ mass w R Q a
      have next (Q : Finset α) (size : Q.card ≤ 2^p) (qt : Q ⊆ P) (oq : Outer T Q) :
          l*(keep Q).card ≤ cost (s+1) p * ∑ x ∈ Q, w x := by
        have subq : keep Q ⊆ S := filter_subset _ _
        apply descend size (qt.trans sub) oq (free.sub (Subset.refl _) subq)
          (small.sub (Subset.refl _) subq) (fun a ha => massive a (subq ha))
        all_goals
          intro a ha
          have e := (mem_filter.mp ha).2
          first | exact e | rw [pow_succ]; nlinarith only [e]
      have cover : S ⊆ SA ∪ SB ∪ (keep L ∪ keep U) := by
        intro a ha
        have full : T ⊆ A ∪ B ∪ P := by
          intro x hx
          rcases out x hx with e|e|e
          · exact mem_union_right _ e
          · exact mem_union_left _ (mem_union_left _ (mem_filter.mpr ⟨hx,e⟩))
          · exact mem_union_left _ (mem_union_right _ (mem_filter.mpr ⟨hx,e⟩))
        have high : mass w R T a ≤ mass w R A a + mass w R B a +
            (mass w R L a + mass w R U a) := by
          have v : mass w R T a ≤ mass w R (A ∪ B ∪ P) a :=
            sum_le_sum_of_subset (filter_subset_filter _ full)
          refine (v.trans (mass_union_le w R _ _ a)).trans
            (Nat.add_le_add (mass_union_le w R A B a) ?_)
          rw [eq]
          exact mass_union_le w R L U a
        have init := massive a ha
        rw [pow_succ] at init
        have big4 : 4*(4^s*l) ≤ mass w R T a := by nlinarith only [init]
        have lo : l ≤ 4^s*l := Nat.le_mul_of_pos_left _ (by positivity)
        simp only [SA,SB,keep,mem_union,mem_filter,ha,true_and]
        omega
      have cc := (card_le_card cover).trans ((card_union_le _ _).trans
        (Nat.add_le_add (card_union_le _ _) (card_union_le _ _)))
      have count := Nat.mul_le_mul_left l cc
      simp only [mul_add] at count
      have dis : Disjoint L U := disjoint_left.mpr fun _ hx hy => (sep _ hx _ hy).false
      have total : ∑ x ∈ P, w x = (∑ x ∈ L, w x) + ∑ x ∈ U, w x := by
        rw [eq,sum_union dis]
      have q := count.trans (Nat.add_le_add (Nat.add_le_add ia ib)
        (Nat.add_le_add (next L lh ls ol) (next U uh us ou)))
      rw [← mul_add (cost (s+1) p), ← total, ← add_mul, ← add_mul] at q
      exact q.trans (Nat.mul_le_mul_right _ (cost_step s p))

theorem packing [Nonempty α] (hp : P.card ≤ 2^p)
    (free : FreeDiff R P S s) (small : Small w R P S l)
    (massive : ∀ a ∈ S, 4^s*l ≤ mass w R P a) :
    l*S.card ≤ cost s p * ∑ x ∈ P, w x :=
  window_bound s p hp (Subset.refl _) (fun _ hx => Or.inl hx) free small massive
    (fun a ha => (massive a ha).trans (Nat.le_mul_of_pos_left _ (by decide)))

end
end EpsNets3D.ExclusivePacking
