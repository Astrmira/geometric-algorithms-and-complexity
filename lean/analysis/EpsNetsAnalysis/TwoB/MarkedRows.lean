module

public import EpsNetsAnalysis.TwoB.GuardInduction
public import EpsNetsAnalysis.TwoB.DSMarked

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V Y : Type} [Fintype X] {S : Finset V} {U M : V → X → Prop}
  {k A D K : ℕ} {g : V → Y} {z : Y → X → ℝ}

/-- 在每一行只为每组首次出现付费。 -/
def population (U : V → X → Prop) (S : Finset V) (g : V → Y) :=
  ∑ x, ((rows U S x).image g).card

def group (S : Finset V) (g : V → Y) (y : Y) := S.filter (fun i => g i = y)

/-- 标记与有序的小组。允许负项检验按完整的 U 表进行。 -/
structure Marked (U M : V → X → Prop) (S : Finset V) (g : V → Y)
    (z : Y → X → ℝ) (k A D K : ℕ) : Prop where
  sub : ∀ i ∈ S, ∀ x, M i x → U i x
  mass : ∀ i ∈ S, k ≤ 16*(col M i).card
  pop : 32*population U S g ≤ A*Fintype.card X
  small : ∀ i ∈ S, ∀ j ∈ S, i ≠ j → g i = g j → D*(col M i ∩ col M j).card < k
  tie : ∀ y x x', z y x = z y x' → ∀ i ∈ group S g y, (U i x ↔ U i x')
  cap : ∀ y, DS.Cap (group S g y) (z y) M U K

/-- 常数只用来舍弃行度过高的行。 -/
def H : ℕ := 16384

def Repeat (M : V → X → Prop) (S : Finset V) (g : V → Y) (x : X) :=
  ∃ i ∈ S, ∃ j ∈ S, i ≠ j ∧ g i = g j ∧ M i x ∧ M j x

def good (U M : V → X → Prop) (S : Finset V) (g : V → Y) (A : ℕ) :=
  univ.filter (fun x => Repeat M S g x ∧ deg U S x ≤ H*A)

theorem Marked.row_bound (m : Marked U M S g z k A D K) (x : X) :
    H*A*deg M S x ≤ H*A*((rows U S x).image g).card +
      (if x ∈ good U M S g A then (H*A)^2 else 0) + (deg U S x)^2 := by
  have sub : rows M S x ⊆ rows U S x := by
    intro i hi
    obtain ⟨a,b⟩ := in_rows.mp hi
    exact in_rows.mpr ⟨a,m.sub i a x b⟩
  have c : deg M S x ≤ deg U S x := card_le_card sub
  by_cases r : Repeat M S g x
  · by_cases u : deg U S x ≤ H*A
    · have hh : x ∈ good U M S g A := mem_filter.mpr ⟨mem_univ _,r,u⟩
      simp only [hh,↓reduceIte]
      have a := Nat.mul_le_mul_left (H*A) (c.trans u)
      rw [← sq] at a
      omega
    · have a := Nat.mul_le_mul (le_of_not_ge u) c
      rw [← sq] at a
      omega
  · have a : Set.InjOn g ↑(rows M S x) := by
      intro i hi j hj e
      obtain ⟨a,b⟩ := in_rows.mp hi
      obtain ⟨c,d⟩ := in_rows.mp hj
      exact by_contra fun n => r ⟨i,a,j,c,n,e,b,d⟩
    have w := card_le_card (image_subset_image (f := g) sub)
    rw [card_image_of_injOn a] at w
    exact (Nat.mul_le_mul_left _ w).trans (by omega)

theorem Marked.many (m : Marked U M S g z k A D K) (a : 1 ≤ A) (h : Large U S k A) :
    Fintype.card X ≤ 64*H*(good U M S g A).card := by
  have w : S.card*k ≤ 16*(∑ x, deg M S x) := by
    have w := sum_le_sum (s := S) (fun i hi => m.mass i hi)
    rw [sum_const,smul_eq_mul,← mul_sum,← sum_deg] at w
    exact w
  have u := sum_le_sum (s := univ) (fun x _ => m.row_bound x)
  rw [sum_add_distrib,sum_add_distrib,← mul_sum,← mul_sum] at u
  simp only [sum_ite_mem,univ_inter,sum_const,smul_eq_mul] at u
  apply le_of_mul_le_mul_left _ (show 0 < A^2 by positivity)
  have p := Nat.mul_le_mul_left (H*A) (h.lo.trans w)
  have q := Nat.mul_le_mul_left (H*A) m.pop
  unfold population at q
  have b := h.bound
  unfold moment at b
  unfold H at *
  linarith only [p,q,b,u,Nat.zero_le (A^2*(good U M S g A).card)]

open scoped symmDiff

/-- 同一份半抽样中，只保留指定的行内标签。 -/
theorem keep_patterns [Fintype V] {W : Type} [Fintype W]
    (B E : W → Finset V) (c : ∀ x, (B x).card ≤ k) (s : ∀ x, E x ⊆ B x) :
    ∃ (R : Finset V) (T : Finset W),
      Fintype.card W ≤ 2^k*T.card ∧ ∀ x ∈ T, B x ∩ R = E x := by
  let U (R : Finset V) := univ.filter (fun x => Disjoint (B x) (R ∆ E x))
  obtain ⟨R,_,best⟩ := exists_max_image univ (fun R => (U R).card) univ_nonempty
  refine ⟨R,U R,?_,?_⟩
  · have a (x : W) : (1:ℝ)/2^k ≤ avg (fun T => miss (B x) (T ∆ E x)) := by
      rw [miss_toggle]
      exact one_div_le_one_div_of_le (by positivity)
        (pow_le_pow_right₀ (by norm_num) (c x))
    have b := sum_le_sum (s := univ) (fun x _ => a x)
    rw [sum_const,card_univ,nsmul_eq_mul,← avg_sum] at b
    have h : avg (fun T => ((U T).card : ℝ)) ≤ ((U R).card : ℝ) :=
      le_trans (avg_mono (g := fun _ => ((U R).card:ℝ))
        (fun T => by exact_mod_cast best T (mem_univ _))) (avg_const _).le
    simp only [miss,sum_boole] at b
    rw [← mul_div_assoc,mul_one] at b
    have z : (Fintype.card W:ℝ) ≤ (U R).card*2^k :=
      (div_le_iff₀ (by positivity)).mp (b.trans h)
    rw [mul_comm] at z
    exact_mod_cast z
  · intro x hx
    have p := disjoint_left.mp (mem_filter.mp hx).2
    ext i
    rw [mem_inter]
    constructor
    · intro h
      by_contra e
      exact p h.1 (mem_symmDiff.mpr (.inl ⟨h.2,e⟩))
    · intro h
      exact ⟨s x h,not_not.mp fun e => p (s x h) (mem_symmDiff.mpr (.inr ⟨h,e⟩))⟩

def view (U : V → X → Prop) (S R : Finset V) (x : X) := rows U S x ∩ R

def ExactPair (M : V → X → Prop) (g : V → Y) (x : X) (E : Finset V) :=
  ∃ i j, i ≠ j ∧ g i = g j ∧ M i x ∧ M j x ∧ E = {i,j}

theorem Marked.isolate [Fintype V] (m : Marked U M S g z k A D K) :
    ∃ (R : Finset V) (T : Finset X),
      (good U M S g A).card ≤ 2^(H*A)*T.card ∧
      ∀ x ∈ T, ExactPair M g x (view U S R x) := by
  let W := ↥(good U M S g A)
  have info (x : W) : Repeat M S g x.val ∧ deg U S x.val ≤ H*A :=
    (mem_filter.mp x.property).2
  choose i hi j hj ne e a b using fun x : W => (info x).1
  let B (x : W) := rows U S x.val
  let E (x : W) := ({i x,j x} : Finset V)
  have s (x : W) : E x ⊆ B x := by
    intro v hv
    rcases mem_insert.mp hv with rfl|r
    · exact in_rows.mpr ⟨hi x,m.sub _ (hi x) _ (a x)⟩
    · rw [mem_singleton] at r
      exact r.symm ▸ in_rows.mpr ⟨hj x,m.sub _ (hj x) _ (b x)⟩
  obtain ⟨R,T,sz,eq⟩ := keep_patterns B E (fun x => (info x).2) s
  refine ⟨R,T.image Subtype.val,?_,?_⟩
  · rw [card_image_of_injective _ Subtype.val_injective]
    simpa only [W,Fintype.card_coe] using sz
  · intro x hx
    obtain ⟨u,hu,rfl⟩ := mem_image.mp hx
    exact ⟨i u,j u,ne u,e u,a u,b u,eq u hu⟩

variable {R : Finset V} {T : Finset X}

theorem Marked.charge_pairs (m : Marked U M S g z k A D K)
    (h : ∀ x ∈ T, ExactPair M g x (view U S R x)) :
    D*T.card ≤ (T.image (view U S R)).card*k := by
  let E := view U S R
  have bound (B : Finset V) (hb : B ∈ T.image E) :
      D*(T.filter (fun x => E x = B)).card ≤ k := by
    obtain ⟨x,hx,rfl⟩ := mem_image.mp hb
    obtain ⟨i,j,ne,e,_,_,p⟩ := h x hx
    have mi : i ∈ E x := by change i ∈ view U S R x; rw [p]; simp
    have mj : j ∈ E x := by change j ∈ view U S R x; rw [p]; simp
    have sub : T.filter (fun w => E w = E x) ⊆ col M i ∩ col M j := by
      intro y hy
      obtain ⟨u,d⟩ := mem_filter.mp hy
      obtain ⟨a,b,_,_,am,bm,v⟩ := h y u
      have test (l : V) (t : l ∈ E x) : M l y := by
        rw [← d] at t
        change l ∈ view U S R y at t
        rw [v] at t
        rcases mem_insert.mp t with rfl|f
        · exact am
        · exact (mem_singleton.mp f).symm ▸ bm
      exact mem_inter.mpr ⟨in_col.mpr (test i mi),in_col.mpr (test j mj)⟩
    have si := (in_rows.mp (mem_inter.mp mi).1).1
    have sj := (in_rows.mp (mem_inter.mp mj).1).1
    exact (Nat.mul_le_mul_left _ (card_le_card sub)).trans (m.small _ si _ sj ne e).le
  have a := sum_le_sum (s := T.image E) bound
  rw [← mul_sum,sum_const,smul_eq_mul,sum_card_fiberwise_eq_card_filter] at a
  rw [filter_true_of_mem (fun _ x => mem_image_of_mem _ x)] at a
  exact a


end
end EpsNets3D.TwoB.Upper
