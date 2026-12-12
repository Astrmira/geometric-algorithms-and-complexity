module

public import EpsNetsAnalysis.DensePair
public import EpsNetsAnalysis.GridWords

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

/-- 前后缀的相等关系。在此阶段不必指定每个位的具体值。 -/
def Pattern (h d : ℕ) (f : ℕ → ℕ) (S : Finset Cell) :=
  ∃ e : Cell → Cell, (∀ x ∈ cells h, e x ∈ S) ∧
    ∀ i ≤ h, ∀ x ∈ cells h, ∀ y ∈ cells h,
      same d (f i) (e x) (e y) ↔ same h i x y

theorem Pattern.inj {h d : ℕ} {e : Cell → Cell} {f : ℕ → ℕ}
    (corr : ∀ i ≤ h, ∀ x ∈ cells h, ∀ y ∈ cells h,
      same d (f i) (e x) (e y) ↔ same h i x y) : Set.InjOn e ↑(cells h) := by
  intro x hx y hy eq
  have he (i : ℕ) (hi : i ≤ h) := (corr i hi x hx y hy).mp (by rw [eq]; exact ⟨rfl,rfl⟩)
  exact Prod.ext ((same_first hx hy).mp (he 0 (Nat.zero_le _))) ((same_last hx hy).mp (he h le_rfl))

def gapSize (h r : ℕ) := 4^h*(r+2)

private theorem switch {k a b : ℕ} (ha : a < 2^k) (hb : b < 2^k) (ne : a ≠ b) :
    ∃ F : ℕ → ℕ, (∀ i < 2, F i < 2^k) ∧
      (∀ i < 2, F i = a ∨ F i = b) ∧ (∀ i < 2, ∀ j < 2, F i = F j ↔ i = j) := by
  refine ⟨fun i => if i = 0 then a else b,?_,?_,?_⟩
  · intros; dsimp only; split <;> assumption
  · intros; dsimp only; split <;> simp
  · intro i hi j hj
    dsimp only
    split_ifs <;> simp_all <;> omega

theorem x_eq {k n : ℕ} {a b c d : Cell} (ha : a ∈ cells k) (hb : b ∈ cells k)
    (hc : c ∈ cells n) (hd : d ∈ cells n) :
    (join k n a c).1 = (join k n b d).1 ↔ a.1 = b.1 ∧ c.1 = d.1 := by
  constructor
  · intro h
    have h1 : (join k n a c).1 % 2^k = a.1 := congrArg Prod.fst (split_join ha hc).1
    have h2 : (join k n b d).1 % 2^k = b.1 := congrArg Prod.fst (split_join hb hd).1
    have h3 : (join k n a c).1 / 2^k = c.1 := congrArg Prod.fst (split_join ha hc).2
    have h4 : (join k n b d).1 / 2^k = d.1 := congrArg Prod.fst (split_join hb hd).2
    rw [h] at h1 h3
    exact ⟨h1.symm.trans h2,h3.symm.trans h4⟩
  · rintro ⟨p,q⟩; simp [join,p,q]

theorem recur_step {h n k : ℕ} {f : ℕ → ℕ} {S T : Finset Cell}
    (h0 : f 0 = 0) (h1 : f 1 = k) (hf : ∀ i ≤ h+1, f i ≤ k+n)
    (ha : ∀ i ≤ h, k ≤ f (i+1)) (sub : T ⊆ cells n)
    (p : Pattern h n (fun i => f (i+1)-k) T)
    {a b c d : ℕ} (ax : a < 2^k) (bx : b < 2^k) (cy : c < 2^k) (dy : d < 2^k)
    (ne : a ≠ b) (ne' : c ≠ d)
    (box : ∀ v ∈ T, ∀ u : Cell, (u.1 = a ∨ u.1 = b) → (u.2 = c ∨ u.2 = d) → join k n u v ∈ S) :
    Pattern (h+1) (k+n) f S := by
  obtain ⟨F,hF,fF,iF⟩ := switch ax bx ne
  obtain ⟨G,hG,fG,iG⟩ := switch cy dy ne'
  obtain ⟨e,he,eq⟩ := p
  let A := fun x => front 1 h x
  let B := fun x => back 1 h x
  let C := fun x => (F (A x).1,G (A x).2)
  have parts' (x : Cell) (hx : x ∈ cells (h+1)) : A x ∈ cells 1 ∧ B x ∈ cells h :=
    parts (by rwa [Nat.add_comm 1 h])
  have pc (x : Cell) (hx : x ∈ cells (h+1)) : C x ∈ cells k :=
    mem_cells.mpr ⟨hF _ (mem_cells.mp (parts' x hx).1).1,hG _ (mem_cells.mp (parts' x hx).1).2⟩
  have pe (x : Cell) (hx : x ∈ cells (h+1)) : e (B x) ∈ cells n :=
    sub (he _ (parts' x hx).2)
  refine ⟨fun x => join k n (C x) (e (B x)),?_,?_⟩
  · intro x hx
    have h' := mem_cells.mp (parts' x hx).1
    exact box _ (he _ (parts' x hx).2) _ (fF _ h'.1) (fG _ h'.2)
  intro i hi x hx y hy
  obtain ⟨px,qx⟩ := parts' x hx
  obtain ⟨py,qy⟩ := parts' y hy
  have ex : join 1 h (A x) (B x) = x := join_split _ _ _
  have ey : join 1 h (A y) (B y) = y := join_split _ _ _
  cases i with
  | zero =>
    have ee := eq 0 (by omega) _ qx _ qy
    simp only [zero_add,h1,Nat.sub_self] at ee
    rw [same_first (pe _ hx) (pe _ hy),same_first qx qy] at ee
    rw [h0,same_first (join_mem (pc _ hx) (pe _ hx)) (join_mem (pc _ hy) (pe _ hy)),
        same_first hx hy,x_eq (pc _ hx) (pc _ hy) (pe _ hx) (pe _ hy),ee]
    have h : (C x).1 = (C y).1 ↔ (A x).1 = (A y).1 :=
      iF _ (mem_cells.mp px).1 _ (mem_cells.mp py).1
    rw [h,← x_eq px py qx qy,ex,ey]
  | succ i =>
    have hyc : (C x).2 = (C y).2 ↔ (A x).2 = (A y).2 :=
      iG _ (mem_cells.mp px).2 _ (mem_cells.mp py).2
    have e1 := eq i (by omega) _ qx _ qy
    have e2 := join_same (i := i) (by omega) px py qx qy
    rw [ex,ey,Nat.add_comm 1 h,Nat.add_comm 1 i] at e2
    have le := ha i (by omega)
    have hu := hf (i+1) hi
    have e3 := join_same (i := f (i+1)-k) (by omega) (pc _ hx) (pc _ hy) (pe _ hx) (pe _ hy)
    rw [Nat.add_sub_of_le le] at e3
    exact e3.trans ((and_congr hyc e1).trans e2.symm)

private theorem same_card' (B : Finset Cell) (p : Cell → Prop) (d e : DecidablePred p) :
    (@Finset.filter Cell p d B).card = (@Finset.filter Cell p e B).card := by
  rw [Subsingleton.elim d e]

theorem grid_count {d : ℕ} {S : Finset Cell} (hs : S ⊆ cells d) :
    S.card = ∑ x ∈ cells d, if x ∈ S then 1 else 0 := by
  rw [← card_filter,filter_mem_eq_inter,inter_eq_right.mpr hs]

private theorem extract0 (h n r : ℕ) (f : ℕ → ℕ) (S : Finset Cell)
    (first : f 0 = 0) (lim : ∀ i ≤ h, f i ≤ n)
    (sep : ∀ i < h, f i + gapSize h r ≤ f (i+1))
    (sub : S ⊆ cells n) (dense : 4^n ≤ 2^r*S.card) : Pattern h n f S := by
  induction h generalizing n r f S with
  | zero =>
    obtain ⟨a,ha⟩ := card_pos.mp (show 0 < S.card by
      by_contra! he
      rw [Nat.eq_zero_of_le_zero he,mul_zero] at dense
      exact (by positivity : 0 < (4:ℕ)^n).not_ge dense)
    refine ⟨fun _ => a,fun _ _ => ha,?_⟩
    intro i hi x hx y hy
    have he : x = y := by
      have ex := mem_cells.mp hx
      have ey := mem_cells.mp hy
      simp at ex ey
      exact Prod.ext (ex.1.trans ey.1.symm) (ex.2.trans ey.2.symm)
    subst y
    simp [same]
  | succ h ih =>
    let k := f 1
    have e := lim 1 (by omega)
    obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le e
    have bound : 4*r+5 ≤ k := by
      have h1 := sep 0 (by omega)
      rw [first,zero_add,zero_add] at h1
      have h2 : (1:ℕ) ≤ 4^h := by exact Nat.one_le_pow _ _ (by decide)
      unfold gapSize at h1
      rw [pow_succ] at h1
      unfold k
      nlinarith
    let p := fun a b v => join k n (a,b) v ∈ S
    have den : (range (2^k)).card*((range (2^k)).card*(cells n).card) ≤
        2^r * ∑ a ∈ range (2^k), ∑ b ∈ range (2^k), ((cells n).filter (p a b)).card := by
      have e : 4^(k+n) ≤ 2^r*S.card := dense
      rw [grid_count (d := k+n) sub,sum_join] at e
      rw [card_range,cells_card,← Nat.mul_assoc,← mul_pow,show (2:ℕ)*2 = 4 by decide,← pow_add]
      unfold cells at *
      simpa only [p,sum_product,card_filter] using e
    obtain ⟨a,ha,b,hb,c,hc,d,hd,ne,ne',hh⟩ := rectangle (range (2^k)) (cells n) p r
      (by rw [card_range]; exact Nat.pow_le_pow_right (by decide) bound)
      ⟨(0,0),by simp⟩ (by
        apply den.trans_eq
        congr 1
        exact sum_congr rfl (fun _ _ => sum_congr rfl (fun _ _ => same_card' _ _ _ _)))
    let T := (cells n).filter (fun v => (p a c v ∧ p b c v) ∧ p a d v ∧ p b d v)
    have dense' : 4^n ≤ 2^(4*r+6)*T.card := by
      rw [cells_card] at hh
      apply hh.trans_eq
      congr 1
      exact same_card' _ _ _ _
    have g : gapSize h (4*r+6) = gapSize (h+1) r := by unfold gapSize; rw [pow_succ]; ring
    have high : ∀ i ≤ h, k ≤ f (i+1) := by
      intro i hi
      induction i with
      | zero => exact le_rfl
      | succ i ihi =>
        have := sep (i+1) (by omega)
        have := ihi (by omega)
        omega
    have small := ih n (4*r+6) (fun i => f (i+1)-k) T (by simp [k])
      (by intro i hi; have := lim (i+1) (by omega); dsimp [k]; omega)
      (by intro i hi; have := sep (i+1) (by omega); have := high i (by omega); rw [g]; omega)
      (filter_subset _ _) dense'
    refine recur_step first rfl lim high (filter_subset _ _) small
      (mem_range.mp ha) (mem_range.mp hb) (mem_range.mp hc) (mem_range.mp hd) ne ne' ?_
    rintro v hv ⟨s,t⟩ e1 e2
    have h := (mem_filter.mp hv).2
    change s = a ∨ s = b at e1
    change t = c ∨ t = d at e2
    rcases e1 with rfl|rfl <;> rcases e2 with rfl|rfl
    · exact h.1.1
    · exact h.2.1
    · exact h.1.2
    · exact h.2.2

/-- 给定间距足够大的切口，密度在各横纵字母的两次复制中至多损失四次方。 -/
theorem extract (h d r : ℕ) (f : ℕ → ℕ) (S : Finset Cell)
    (lim : ∀ i ≤ h, f i ≤ d) (sep : ∀ i < h, f i + gapSize h r ≤ f (i+1))
    (sub : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card) : Pattern h d f S := by
  obtain ⟨n,rfl⟩ := Nat.exists_eq_add_of_le (lim 0 (by omega))
  let k := f 0
  let T := fun u => (cells n).filter (fun v => join k n u v ∈ S)
  have ex : ∃ u ∈ cells k, 4^n ≤ 2^r*(T u).card := by
    by_contra! hn
    have e := sum_lt_sum_of_nonempty (s := cells k) (show (cells k).Nonempty from ⟨(0,0),by simp⟩) hn
    rw [← mul_sum,sum_const,smul_eq_mul,cells_card,← pow_add] at e
    apply e.not_ge
    rw [grid_count sub,sum_join] at dense
    simpa only [T,k,card_filter] using dense
  obtain ⟨u,hu,e⟩ := ex
  have hi (i : ℕ) (l : i ≤ h) : k ≤ f i := by
    induction i with
    | zero => exact le_rfl
    | succ i ih =>
      have := ih (by omega)
      have := sep i (by omega)
      omega
  have up (i : ℕ) (l : i ≤ h) : f i-k ≤ n := by
    have := lim i l
    unfold k; omega
  obtain ⟨g,hg,eq⟩ := extract0 h n r (fun i => f i-k) (T u) (by simp [k]) up
    (by intro i l; have := sep i l; have := hi i l.le; omega) (filter_subset _ _) e
  refine ⟨fun x => join k n u (g x),fun x hx => (mem_filter.mp (hg x hx)).2,?_⟩
  intro i li x hx y hy
  have hs := join_same (up i li) hu hu (mem_filter.mp (hg x hx)).1 (mem_filter.mp (hg y hy)).1
  rw [Nat.add_sub_of_le (hi i li),and_iff_right rfl] at hs
  exact hs.trans (eq i li x hx y hy)

end
end EpsNets3D.DenseGrid
