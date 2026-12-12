module

public import EpsNetsAnalysis.GridMarks

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

def freeCut (d : ℕ) (B : ℕ → Finset Cell) (i : ℕ) (q : Cell) :=
  marked d i q ∧ q ∉ B i

theorem clean_window {d l L m : ℕ} {B : ℕ → Finset Cell} {J : ℕ} (sub : ∀ I : Finset ℕ, ∑ i ∈ I, (B i).card ≤ J)
    (hL : 0 < L) (budget : m*l*J ≤ L*4^d) (a : ℕ) :
    ∃ s, a ≤ s ∧ s < a+L ∧
      m*(∑ j ∈ range l, (B (s+2*j+1)).card) ≤ 4^d := by
  have ub (j : ℕ) (_ : j ∈ range l) :
      ∑ i ∈ range L, (B (a+i+2*j+1)).card ≤ J := by
    have h := sub ((range L).image (fun i => a+i+2*j+1))
    rw [sum_image (by intro i _ k _ e; dsimp only at e; omega)] at h
    exact h
  have h := sum_le_sum ub
  rw [sum_comm,sum_const,smul_eq_mul,card_range] at h
  have e := Nat.mul_le_mul_left m h
  rw [mul_sum,← Nat.mul_assoc] at e
  by_contra! hn
  have lt := sum_lt_sum_of_nonempty (s := range L) (nonempty_range_iff.mpr hL.ne')
    (fun i hi => hn (a+i) (by omega) (by have := mem_range.mp hi; omega))
  rw [sum_const,smul_eq_mul,card_range] at lt
  exact lt.not_ge (e.trans budget)

theorem buffer {d r L a : ℕ} {B : ℕ → Finset Cell} {J : ℕ} {S : Finset Cell}
    (sub : ∀ I : Finset ℕ, ∑ i ∈ I, (B i).card ≤ J) (hL : 2*(4*(r+2)) ≤ L) (ha : a+2*L ≤ d)
    (budget : 2^(2*r+5)*J ≤ L*4^d)
    (hs : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card) :
    ∃ i, a ≤ i ∧ i < a+2*L ∧ 4^d ≤ 2^(2*r+5)*(S.filter (freeCut d B i)).card := by
  let l := 4*(r+2)
  have aux : 2^(r+2)*l ≤ 2^(2*r+5) := by
    have e : r+2 ≤ 2^(r+1) := by
      clear * - r
      induction r with
      | zero => decide
      | succ r ih => rw [pow_succ _ (r+1)]; omega
    apply le_trans (Nat.mul_le_mul_left _ (Nat.mul_le_mul_left 4 e))
    rw [show (4:ℕ) = 2^2 by decide,← pow_add,← pow_add,show r+2+(2+(r+1)) = 2*r+5 by omega]
  obtain ⟨s,ls,us,ok⟩ := clean_window (d := d) sub (show 0 < L by omega)
    ((Nat.mul_le_mul_right _ aux).trans budget) a
  let i := fun j => s+2*j+1
  let bad := (cells d).filter (avoids d s l)
  let left := fun j => S.filter (freeCut d B (i j))
  have cov : S ⊆ bad ∪ (range l).biUnion (fun j => B (i j) ∪ left j) := by
    intro x hx
    by_cases h : avoids d s l x
    · exact mem_union_left _ (mem_filter.mpr ⟨hs hx,h⟩)
    unfold avoids at h
    push Not at h
    obtain ⟨j,hj,e⟩ := h
    apply mem_union_right
    refine mem_biUnion.mpr ⟨j,mem_range.mpr hj,?_⟩
    by_cases u : x ∈ B (i j)
    · exact mem_union_left _ u
    exact mem_union_right _ (mem_filter.mpr ⟨hx,e,u⟩)
  have h := (card_le_card cov).trans ((card_union_le _ _).trans
    (Nat.add_le_add_left (card_biUnion_le.trans (sum_le_sum fun _ _ => card_union_le _ _)) _))
  rw [sum_add_distrib] at h
  have hb : 2^(r+2)*bad.card ≤ 4^d := rare d s r (by omega)
  have h0 : 2^(r+2)*(∑ j ∈ range l,(B (i j)).card) ≤ 4^d := ok
  have hh := Nat.mul_le_mul_left (2^(r+2)) h
  rw [pow_add (2:ℕ) r 2] at hh hb h0
  have tot : 4^d ≤ 2^(r+2)*(∑ j ∈ range l,(left j).card) := by
    rw [pow_add]
    linarith only [hh,hb,h0,dense,Nat.zero_le (4^d)]
  by_contra! hn
  have little (j : ℕ) (hj : j ∈ range l) : 2^(2*r+5)*(left j).card < 4^d := by
    have := mem_range.mp hj
    apply hn (i j)
    · unfold i; omega
    · unfold i l at *; omega
  have e := sum_lt_sum_of_nonempty (s := range l) (nonempty_range_iff.mpr (by unfold l; omega)) little
  rw [← mul_sum,sum_const,smul_eq_mul,card_range] at e
  linarith only [e,Nat.mul_le_mul_left l tot,Nat.mul_le_mul_right (∑ j ∈ range l,(left j).card) aux]

def loss (r j : ℕ) := 2^j*(r+5)-5

theorem loss_eq (r j : ℕ) : loss r (j+1) = 2*loss r j+5 := by
  have : 5 ≤ 2^j*(r+5) := le_trans (by omega : 5 ≤ r+5) (Nat.le_mul_of_pos_left _ (by positivity))
  unfold loss
  rw [pow_succ',Nat.mul_assoc]
  omega

theorem loss_mono (r : ℕ) : Monotone (loss r) :=
  monotone_nat_of_le_succ fun i => by rw [loss_eq]; omega

theorem buffers {d h L r g : ℕ} {B : ℕ → Finset Cell} {J : ℕ} {S : Finset Cell}
    (sub : ∀ I : Finset ℕ, ∑ i ∈ I, (B i).card ≤ J) (hs : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card)
    (hL : 8*gapSize h (loss r (h+1)) ≤ L) (hl : 4*(h+1)*L+h*g ≤ d)
    (budget : 2^(loss r (h+1))*J ≤ L*4^d) :
    ∀ j ≤ h+1, ∃ (T : Finset Cell) (f : ℕ → ℕ), T ⊆ S ∧ 4^d ≤ 2^(loss r j)*T.card ∧
      ∀ i < j, 4*i*L+i*g ≤ f i ∧ f i < 4*i*L+i*g+2*L ∧ ∀ q ∈ T, freeCut d B (f i) q := by
  intro j hj
  induction j with
  | zero =>
    refine ⟨S,fun _ => 0,Subset.refl _,?_,by simp⟩
    simpa [loss] using dense
  | succ j ih =>
    obtain ⟨T,f,inc,den,ok⟩ := ih (by omega)
    have le : loss r (j+1) ≤ loss r (h+1) := loss_mono r hj
    have h1 : 2*(4*(loss r j+2)) ≤ L := by
      have e : loss r (h+1)+2 ≤ gapSize h (loss r (h+1)) := Nat.le_mul_of_pos_left _ (by positivity)
      rw [loss_eq] at le
      omega
    have h2 : 4*j*L+j*g+2*L ≤ d := by
      linarith only [hl,Nat.mul_le_mul_right L hj,Nat.mul_le_mul_right g (show j ≤ h by omega),Nat.zero_le L]
    have h3 := (Nat.mul_le_mul_right J (Nat.pow_le_pow_right (by decide : 0 < 2) le)).trans budget
    rw [loss_eq] at h3
    obtain ⟨k,lk,uk,big⟩ := buffer sub h1 h2 h3 (inc.trans hs) den
    refine ⟨T.filter (freeCut d B k),fun i => if i = j then k else f i,
      (filter_subset _ _).trans inc,by rwa [loss_eq],?_⟩
    intro i hi
    dsimp only
    split
    · rename_i e
      subst i
      exact ⟨lk,uk,fun _ h => (mem_filter.mp h).2⟩
    · obtain ⟨l,u,h⟩ := ok i (by omega)
      exact ⟨l,u,fun _ e => h _ (mem_filter.mp e).1⟩

def usable (d : ℕ) (E : Finset Label) := freeCut d (fun i => deleted d i E)

theorem retained_pattern {d h r : ℕ} {E : Finset Label} {S : Finset Cell}
    (sub : E ⊆ labels d) (hs : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card)
    (depth : 4*(h+1)*(8*gapSize h (loss r (h+1))) ≤ d)
    (deleted_rows : 12*(h+1)*2^(loss r (h+1))*E.card ≤ (labels d).card) :
    ∃ T f, T ⊆ S ∧ Pattern h d f T ∧ ∀ i ≤ h, f i ≤ d ∧ ∀ q ∈ T, usable d E (f i) q := by
  let L := d/(4*(h+1))
  have hL : 8*gapSize h (loss r (h+1)) ≤ L :=
    (Nat.le_div_iff_mul_le (by positivity)).mpr (by rwa [Nat.mul_comm])
  have low : 4*(h+1)*L ≤ d := Nat.mul_div_le _ _
  have high : d < (L+1)*(4*(h+1)) := (Nat.div_lt_iff_lt_mul (by positivity)).mp (Nat.lt_succ_self _)
  have lp : 0 < L := lt_of_lt_of_le (by unfold gapSize; positivity) hL
  have hd : 1 ≤ d := lt_of_lt_of_le (by positivity) low
  have h' : d+3 ≤ 12*(h+1)*L := by
    linarith only [high,Nat.mul_le_mul_left (h+1) (show 1 ≤ L from lp),Nat.zero_le h]
  have budget : 2^(loss r (h+1))*(E.card*2^d) ≤ L*4^d := by
    have e : 12*(h+1)*(2^(loss r (h+1))*E.card) ≤ 12*(h+1)*L*2^d := by
      linarith only [labels_card hd,deleted_rows,Nat.mul_le_mul_right (2^d) h',Nat.zero_le (labels d).card]
    rw [Nat.mul_assoc (12*(h+1)) L (2^d)] at e
    have f := Nat.le_of_mul_le_mul_left e (by positivity)
    rw [show (4:ℕ)^d = 2^d*2^d by rw [← mul_pow]; rfl]
    linarith only [Nat.mul_le_mul_right (2^d) f]
  obtain ⟨T,f,hT,hden,ok⟩ := buffers (g := 0)
    (B := fun i => deleted d i E) (deletion_sum sub) hs dense hL (by simpa using low)
    budget (h+1) le_rfl
  simp only [mul_zero,add_zero] at ok
  have bound (i : ℕ) (hi : i ≤ h) : f i ≤ d := by
    linarith only [(ok i (by omega)).2.1,low,Nat.mul_le_mul_right L hi,Nat.zero_le L]
  refine ⟨T,f,hT,extract _ _ _ _ _ bound ?_ (hT.trans hs) hden,
    fun i hi => ⟨bound i hi,(ok i (by omega)).2.2⟩⟩
  intro i hi
  linarith only [(ok i (by omega)).2.1,(ok (i+1) (by omega)).1,hL,
    Nat.zero_le (gapSize h (loss r (h+1)))]

end
end EpsNets3D.DenseGrid
