module

public import EpsNetsAnalysis.SafeExtract
public import EpsNetsAnalysis.InducedTable

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


abbrev Table := Cell → Label → Prop

def missed (d : ℕ) (R : Table) (q : Cell) :=
  (labels d).filter fun x => hit d q x ∧ ¬ R q x

def extra (d : ℕ) (R : Table) (q : Cell) :=
  (labels d).filter fun x => ¬hit d q x ∧ R q x

def forbiddenRows (d : ℕ) (R : Table) (q : Cell) :=
  (extra d R q).image (corner d)

def lost (d : ℕ) (S : Finset Cell) (R : Table) (i : ℕ) :=
  S.filter fun q => i ∈ (missed d R q).image Prod.fst

def discard (d : ℕ) (S : Finset Cell) (E : Finset Label) (R : Table) (i : ℕ) :=
  deleted d i E ∪ lost d S R i

variable {d h r D : ℕ} {R : Table} {S : Finset Cell} {E : Finset Label}

theorem discard_bound (sub : E ⊆ labels d) (hs : S ⊆ cells d)
    (err : ∀ q ∈ S, (missed d R q).card ≤ D) (I : Finset ℕ) :
    ∑ i ∈ I, (discard d S E R i).card ≤ E.card*2^d+4^d*D := by
  refine (sum_le_sum fun i _ => card_union_le (deleted d i E) (lost d S R i)).trans ?_
  rw [sum_add_distrib]
  apply Nat.add_le_add (deletion_sum sub I)
  have aux (q : Cell) (hq : q ∈ S) :
      (I.filter fun i => i ∈ (missed d R q).image Prod.fst).card ≤ D := by
    rw [filter_mem_eq_inter]
    exact (card_le_card inter_subset_right).trans (card_image_le.trans (err q hq))
  have u := sum_le_sum aux
  simp only [lost,card_filter,sum_const,smul_eq_mul] at u ⊢
  rw [sum_comm]
  exact u.trans (Nat.mul_le_mul_right _ ((card_le_card hs).trans_eq (cells_card d)))

def Submatrix (h d : ℕ) (S : Finset Cell) (E : Finset Label) (R : Table) :=
  ∃ (e : Cell → Cell) (g : Label → Label),
    Set.InjOn e ↑(cells h) ∧ Set.InjOn g ↑(labels h) ∧
    (∀ q ∈ cells h, e q ∈ S) ∧ (∀ x ∈ labels h, g x ∈ labels d ∧ g x ∉ E) ∧
    ∀ q ∈ cells h, ∀ x ∈ labels h, R (e q) (g x) ↔ hit h q x

theorem exact_after_noise {f : ℕ → ℕ} {T : Finset Cell} (hs : S ⊆ cells d) (ht : T ⊆ S)
    (pat : Pattern h d f T) (safe : Safe h d f (forbiddenRows d R) T)
    (good : ∀ i ≤ h, f i ≤ d ∧ ∀ q ∈ T, freeCut d (discard d S E R) (f i) q) :
    Submatrix h d S E R := by
  obtain ⟨e,he,eq⟩ := pat
  let g := fun x : Label => row d (f x.1) (e (corner h x))
  have mem (q : Cell) (hq : q ∈ cells h) := hs (ht (he q hq))
  have ok (x : Label) (hx : x ∈ labels h) :
      g x ∈ labels d ∧ g x ∉ E ∧ hit d (e (corner h x)) (g x) := by
    have hi := (mem_labels.mp hx).1
    have hq := corner_mem hx
    have m := mem _ hq
    obtain ⟨mark,clean⟩ := (good _ hi).2 _ (he _ hq)
    have hhit := row_hit mark
    refine ⟨row_label (good _ hi).1 m,?_,hhit⟩
    intro hx'
    exact clean (mem_union_left _ (mem_biUnion.mpr
      ⟨g x,mem_filter.mpr ⟨hx',rfl⟩,mem_filter.mpr ⟨m,hhit⟩⟩))
  have exactness (q : Cell) (hq : q ∈ cells h) (x : Label) (hx : x ∈ labels h) :
      R (e q) (g x) ↔ hit h q x := by
    have hi := (mem_labels.mp hx).1
    have p := (ok x hx).1
    have hit' := (ok x hx).2.2
    have e' : hit d (e q) (g x) ↔ hit h q x := by
      rw [same_hit hit',same_hit (corner_hit h x)]
      exact eq _ hi _ hq _ (corner_mem hx)
    rw [← e']
    constructor
    · intro a
      by_contra bad
      have extra' : g x ∈ extra d R (e q) := mem_filter.mpr ⟨p,bad,a⟩
      have t := safe x.1 hi _ (he q hq) _ (he _ (corner_mem hx)) _
        (mem_image_of_mem (corner d) extra') (corner_mem p)
        ((same_hit (corner_hit d (g x)) _).mp hit')
      exact bad ((same_hit hit' _).mpr t)
    intro a
    by_contra b
    have miss : g x ∈ missed d R (e q) := mem_filter.mpr ⟨p,a,b⟩
    exact ((good _ hi).2 _ (he q hq)).2 (mem_union_right _
      (mem_filter.mpr ⟨ht (he q hq),mem_image_of_mem Prod.fst miss⟩))
  refine ⟨e,g,Pattern.inj eq,?_,fun q hq => ht (he q hq),
    fun x hx => ⟨(ok x hx).1,(ok x hx).2.1⟩,exactness⟩
  intro x hx y hy hxy
  apply separated hx hy
  intro q hq
  rw [← exactness q hq x hx,← exactness q hq y hy,hxy]


theorem total_loss {h L r : ℕ} (hd : 1 ≤ d) (high : d+3 ≤ 24*(h+1)*L)
    (del : 48*(h+1)*2^r*E.card ≤ (labels d).card)
    (neg : 48*(h+1)*2^r*D ≤ d) :
    2^r*(E.card*2^d+4^d*D) ≤ L*4^d := by
  have a : 2*(2^r*E.card)*2^d ≤ L*4^d := by
    rw [show (4:ℕ)^d = 2^d*2^d by rw [← mul_pow]; rfl,← Nat.mul_assoc L]
    apply Nat.mul_le_mul_right
    apply Nat.le_of_mul_le_mul_left _ (by positivity : 0 < 24*(h+1))
    linarith only [del,labels_card hd,Nat.mul_le_mul_right (2^d) high,Nat.zero_le (labels d).card]
  have b : 2*(2^r*D) ≤ L := by
    apply Nat.le_of_mul_le_mul_left _ (by positivity : 0 < 24*(h+1))
    linarith only [neg,high]
  linarith only [a,Nat.mul_le_mul_right (4^d) b]

/-- 每个保留列可以漏掉少量真项，也可以独立添加指数多个假项。 -/
theorem noisy_dyadic (hh : 1 ≤ h) (sub : E ⊆ labels d) (hs : S ⊆ cells d)
    (den : 4^d ≤ 2^r*S.card) (depth : 4*C h*(r+1) ≤ d)
    (del : 4*K h*2^(4^h*r)*E.card ≤ (labels d).card)
    (neg : 4*K h*2^(4^h*r)*D ≤ d)
    (err : ∀ q ∈ S, (missed d R q).card ≤ D)
    (add : ∀ q ∈ S, (extra d R q).card ≤ 2^(d/(2*h+1))) :
    Submatrix h d S E R := by
  let L := d/(8*(h+1))
  let g := d/(2*h+1)
  let s := loss r (h+1)
  have high : d < (L+1)*(8*(h+1)) :=
    (Nat.div_lt_iff_lt_mul (by positivity)).mp (Nat.lt_succ_self _)
  have low : 8*(h+1)*L ≤ d := Nat.mul_div_le _ _
  have hg : (2*h+1)*g ≤ d := Nat.mul_div_le _ _
  have hl : 4*(h+1)*L+h*g ≤ d := by linarith only [low,hg,Nat.zero_le g]
  have hL : 16*gapSize h s ≤ L := by
    apply (Nat.le_div_iff_mul_le (by positivity)).mpr
    apply le_trans _ depth
    unfold C gapSize s
    have u : loss r (h+1) ≤ 2^(h+1)*(r+5) := Nat.sub_le _ _
    have e : loss r (h+1)+2 ≤ (2^(h+1)*5+2)*(r+1) := by
      linarith only [u,Nat.zero_le (2^(h+1)*r),Nat.zero_le r]
    linarith only [Nat.mul_le_mul_left (128*(h+1)*4^h) e]
  have lp : 0 < L := lt_of_lt_of_le (by unfold gapSize; positivity) hL
  have hd : 1 ≤ d := lt_of_lt_of_le (by positivity) low
  have high' : d+3 ≤ 24*(h+1)*L := by
    linarith only [high,Nat.mul_le_mul_left (h+1) (show 1 ≤ L from lp),Nat.zero_le h]
  have coef : 48*(h+1)*2^s ≤ 4*K h*2^(4^h*r) := by
    have le : 2^(h+1) ≤ (4:ℕ)^h := by
      rw [show (4:ℕ) = 2^2 by decide,← pow_mul]
      exact Nat.pow_le_pow_right (by decide) (by omega)
    have e : s ≤ 2^(h+1)*5 + 4^h*r := by
      apply (Nat.sub_le (2^(h+1)*(r+5)) 5).trans
      linarith only [Nat.mul_le_mul_right r le]
    apply le_trans (Nat.mul_le_mul_left _ (Nat.pow_le_pow_right (by decide : 0 < 2) e))
    unfold K
    rw [pow_add]
    exact le_of_eq (by ring)
  have pay := total_loss hd high' ((Nat.mul_le_mul_right E.card coef).trans del)
    ((Nat.mul_le_mul_right D coef).trans neg)
  obtain ⟨T,f,ht,dense,ok⟩ := buffers (L := L) (h := h) (g := g)
    (discard_bound sub hs err) hs den (show 8*gapSize h s ≤ L by omega) hl pay (h+1) le_rfl
  have lim (i : ℕ) (hi : i ≤ h) : f i ≤ d := by
    linarith only [(ok i (by omega)).2.1,hl,Nat.mul_le_mul_right L hi,
      Nat.mul_le_mul_right g hi,Nat.zero_le L]
  have sep (i : ℕ) (hi : i < h) : f i + spacing h s (g+1) ≤ f (i+1) := by
    have t : h < (4:ℕ)^h := (Nat.lt_two_pow_self).trans_le (Nat.pow_le_pow_left (by decide) h)
    have y : 4^h ≤ gapSize h s := Nat.le_mul_of_pos_right _ (by positivity)
    unfold spacing
    linarith only [(ok i (by omega)).2.1,(ok (i+1) (by omega)).1,hL,t,y,Nat.zero_le h]
  let W := fun q => if q ∈ S then forbiddenRows d R q else ∅
  have cap (q) : (W q).card+1 ≤ 2^(g+1) := by
    have p : 0 < (2:ℕ)^g := by positivity
    rw [pow_succ]
    unfold W
    split
    · rename_i hq
      have a : (forbiddenRows d R q).card ≤ 2^g := card_image_le.trans (add q hq)
      omega
    simp only [card_empty]; omega
  obtain ⟨V,hv,pat,safe⟩ := safe_extract h d s (g+1) f T W cap lim sep (ht.trans hs) dense
  refine exact_after_noise hs (hv.trans ht) pat ?_ (fun i hi =>
    ⟨lim i hi,fun q hq => (ok i (by omega)).2.2 q (hv hq)⟩)
  intro i hi x hx y hy z hz
  exact safe i hi x hx y hy z (by simpa [W,ht (hv hx)] using hz)

end
end EpsNets3D.DenseGrid
